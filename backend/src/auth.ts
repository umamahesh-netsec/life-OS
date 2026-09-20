import crypto from 'node:crypto';
import { Router } from 'express';

import {
  requireAuth,
  type AuthenticatedRequest,
} from './middleware/auth.js';

import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
  rpName,
  rpID,
  origin,
} from './lib/webauthn.js';

import { supabase } from './lib/supabase.js';

const router = Router();

const challenges = new Map<string, string>();

// ============================================================================
// REGISTER PASSKEY — OPTIONS
// ============================================================================

router.post('/register/options', async (req, res) => {
  try {
    const { username } = req.body;

    if (
      typeof username !== 'string' ||
      !username.trim()
    ) {
      return res.status(400).json({
        error: 'Username is required.',
      });
    }

    let { data: user, error } = await supabase
      .from('lifeos_users')
      .select('*')
      .eq('username', username.trim())
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        error: error.message,
      });
    }

    if (!user) {
      const result = await supabase
        .from('lifeos_users')
        .insert({
          username: username.trim(),
        })
        .select()
        .single();

      user = result.data;
      error = result.error;

      if (error || !user) {
        return res.status(500).json({
          error:
            error?.message ??
            'Unable to create user.',
        });
      }
    }

    const {
      data: existingCredentials,
    } = await supabase
      .from('lifeos_passkeys')
      .select('credential_id')
      .eq('user_id', user.id);

    const options =
      await generateRegistrationOptions({
        rpName,
        rpID,
        userName: user.username,
        userDisplayName: user.username,
        attestationType: 'none',

        excludeCredentials:
          existingCredentials?.map(
            (credential) => ({
              id: credential.credential_id,
            }),
          ) ?? [],

        authenticatorSelection: {
          residentKey: 'preferred',
          userVerification: 'preferred',
        },
      });

    challenges.set(
      `register:${user.id}`,
      options.challenge,
    );

    return res.json({
      userId: user.id,
      options,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        error instanceof Error
          ? error.message
          : 'Registration failed.',
    });
  }
});

// ============================================================================
// REGISTER PASSKEY — VERIFY
// ============================================================================

router.post('/register/verify', async (req, res) => {
  try {
    const {
      userId,
      response,
    } = req.body;

    if (
      typeof userId !== 'string' ||
      !response
    ) {
      return res.status(400).json({
        error:
          'userId and response are required.',
      });
    }

    const expectedChallenge =
      challenges.get(
        `register:${userId}`,
      );

    if (!expectedChallenge) {
      return res.status(400).json({
        error:
          'Registration challenge not found or expired.',
      });
    }

    const verification =
      await verifyRegistrationResponse({
        response,
        expectedChallenge,
        expectedOrigin: origin,
        expectedRPID: rpID,
      });

    if (!verification.verified) {
      return res.status(400).json({
        error:
          'Passkey verification failed.',
      });
    }

    const credential =
      verification.registrationInfo
        ?.credential;

    if (!credential) {
      return res.status(500).json({
        error:
          'Credential information was not returned.',
      });
    }

    const { error } = await supabase
      .from('lifeos_passkeys')
      .insert({
        user_id: userId,

        credential_id:
          credential.id,

        public_key:
          Buffer.from(
            credential.publicKey,
          ).toString('base64url'),

        counter:
          credential.counter,

        transports:
          response.response
            ?.transports ?? null,
      });

    if (error) {
      return res.status(500).json({
        error: error.message,
      });
    }

    challenges.delete(
      `register:${userId}`,
    );

    return res.json({
      verified: true,
      message:
        'Passkey registered successfully.',
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        error instanceof Error
          ? error.message
          : 'Registration verification failed.',
    });
  }
});

// ============================================================================
// LOGIN — OPTIONS
// ============================================================================

router.post('/login/options', async (req, res) => {
  try {
    const { username } = req.body;

    if (
      typeof username !== 'string' ||
      !username.trim()
    ) {
      return res.status(400).json({
        error: 'Username is required.',
      });
    }

    const {
      data: user,
      error: userError,
    } = await supabase
      .from('lifeos_users')
      .select('id, username')
      .eq('username', username.trim())
      .maybeSingle();

    if (userError) {
      return res.status(500).json({
        error: userError.message,
      });
    }

    if (!user) {
      return res.status(404).json({
        error: 'LifeOS user not found.',
      });
    }

    const {
      data: credentials,
      error: credentialError,
    } = await supabase
      .from('lifeos_passkeys')
      .select(
        'credential_id, transports',
      )
      .eq('user_id', user.id);

    if (credentialError) {
      return res.status(500).json({
        error:
          credentialError.message,
      });
    }

    if (
      !credentials ||
      credentials.length === 0
    ) {
      return res.status(400).json({
        error:
          'No passkey is registered for this user.',
      });
    }

    const options =
      await generateAuthenticationOptions({
        rpID,

        allowCredentials:
          credentials.map(
            (credential) => ({
              id:
                credential.credential_id,
              transports:
                credential.transports ??
                undefined,
            }),
          ),

        userVerification:
          'preferred',
      });

    challenges.set(
      `login:${user.id}`,
      options.challenge,
    );

    return res.json({
      userId: user.id,
      options,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        error instanceof Error
          ? error.message
          : 'Unable to start login.',
    });
  }
});

// ============================================================================
// LOGIN — VERIFY + CREATE SESSION
// ============================================================================

router.post('/login/verify', async (req, res) => {
  try {
    const {
      userId,
      response,
    } = req.body;

    if (
      typeof userId !== 'string' ||
      !response
    ) {
      return res.status(400).json({
        error:
          'userId and response are required.',
      });
    }

    const expectedChallenge =
      challenges.get(
        `login:${userId}`,
      );

    if (!expectedChallenge) {
      return res.status(400).json({
        error:
          'Login challenge not found or expired.',
      });
    }

    const {
      data: credential,
      error: credentialError,
    } = await supabase
      .from('lifeos_passkeys')
      .select('*')
      .eq(
        'user_id',
        userId,
      )
      .eq(
        'credential_id',
        response.id,
      )
      .maybeSingle();

    if (credentialError) {
      return res.status(500).json({
        error:
          credentialError.message,
      });
    }

    if (!credential) {
      return res.status(404).json({
        error:
          'Passkey credential not found.',
      });
    }

    const verification =
      await verifyAuthenticationResponse({
        response,

        expectedChallenge,

        expectedOrigin: origin,

        expectedRPID: rpID,

        credential: {
          id:
            credential.credential_id,

          publicKey:
            Buffer.from(
              credential.public_key,
              'base64url',
            ),

          counter:
            Number(
              credential.counter,
            ),

          transports:
            credential.transports ??
            undefined,
        },
      });

    if (!verification.verified) {
      return res.status(401).json({
        error:
          'Passkey authentication failed.',
      });
    }

    // ------------------------------------------------------------------------
    // Update authenticator counter
    // ------------------------------------------------------------------------

    const newCounter =
      verification.authenticationInfo
        ?.newCounter;

    if (
      typeof newCounter ===
      'number'
    ) {
      await supabase
        .from('lifeos_passkeys')
        .update({
          counter: newCounter,
        })
        .eq(
          'credential_id',
          credential.credential_id,
        );
    }

    // ------------------------------------------------------------------------
    // Create secure session
    // ------------------------------------------------------------------------

    const sessionToken =
      crypto
        .randomBytes(32)
        .toString('base64url');

    const tokenHash =
      crypto
        .createHash('sha256')
        .update(sessionToken)
        .digest('hex');

    const expiresAt =
      new Date(
        Date.now() +
          7 *
            24 *
            60 *
            60 *
            1000,
      ).toISOString();

    const {
      error: sessionError,
    } = await supabase
      .from('lifeos_sessions')
      .insert({
        user_id: userId,
        token_hash: tokenHash,
        expires_at: expiresAt,
      });

    if (sessionError) {
      return res.status(500).json({
        error:
          sessionError.message,
      });
    }

    challenges.delete(
      `login:${userId}`,
    );

    return res.json({
      verified: true,
      userId,
      sessionToken,
      expiresAt,
      message:
        'LifeOS authentication successful.',
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        error instanceof Error
          ? error.message
          : 'Authentication failed.',
    });
  }
});
// ============================================================================
// CURRENT AUTHENTICATED USER
// ============================================================================

router.get(
  '/me',
  requireAuth,
  async (
    req: AuthenticatedRequest,
    res,
  ) => {
    try {
      const userId = req.userId;

      if (!userId) {
        return res.status(401).json({
          error: 'User is not authenticated.',
        });
      }

      const {
        data: user,
        error,
      } = await supabase
        .from('lifeos_users')
        .select('id, username, created_at')
        .eq('id', userId)
        .single();

      if (error) {
        return res.status(500).json({
          error: error.message,
        });
      }

      return res.json({
        authenticated: true,
        user,
      });
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error:
          error instanceof Error
            ? error.message
            : 'Unable to get authenticated user.',
      });
    }
  },
);
// ============================================================================
// LOGOUT
// ============================================================================

router.post(
  '/logout',
  requireAuth,
  async (
    req: AuthenticatedRequest,
    res,
  ) => {
    try {
      const authorization =
        req.headers.authorization;

      const token =
        authorization
          ?.replace(/^Bearer\s+/i, '')
          .trim();

      if (!token) {
        return res.status(401).json({
          error:
            'Authentication token is missing.',
        });
      }

      const tokenHash =
        crypto
          .createHash('sha256')
          .update(token)
          .digest('hex');

      const {
        error,
      } = await supabase
        .from('lifeos_sessions')
        .delete()
        .eq(
          'token_hash',
          tokenHash,
        );

      if (error) {
        return res.status(500).json({
          error: error.message,
        });
      }

      return res.json({
        loggedOut: true,
        message:
          'LifeOS session terminated.',
      });
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        error:
          error instanceof Error
            ? error.message
            : 'Logout failed.',
      });
    }
  },
);
export default router;
import crypto from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';
import { supabase } from '../lib/supabase.js';

export interface AuthenticatedRequest
  extends Request {
  userId?: string;
}

export async function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) {
  try {
    const authorization =
      req.headers.authorization;

    if (
      !authorization ||
      !authorization.startsWith('Bearer ')
    ) {
      return res.status(401).json({
        error: 'Authentication required.',
      });
    }

    const token =
      authorization.substring(7).trim();

    if (!token) {
      return res.status(401).json({
        error: 'Authentication token is missing.',
      });
    }

    const tokenHash = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    const {
      data: session,
      error,
    } = await supabase
      .from('lifeos_sessions')
      .select('id, user_id, expires_at')
      .eq('token_hash', tokenHash)
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        error: error.message,
      });
    }

    if (!session) {
      return res.status(401).json({
        error: 'Invalid session.',
      });
    }

    if (
      new Date(session.expires_at) <=
      new Date()
    ) {
      await supabase
        .from('lifeos_sessions')
        .delete()
        .eq('id', session.id);

      return res.status(401).json({
        error: 'Session expired.',
      });
    }

    req.userId = session.user_id;

    next();
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error:
        error instanceof Error
          ? error.message
          : 'Authentication check failed.',
    });
  }
}

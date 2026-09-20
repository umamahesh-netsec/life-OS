import React, {
  useState,
  useEffect,
  useCallback,
} from 'react';

import {
  motion,
  AnimatePresence,
} from 'framer-motion';

import {
  startAuthentication,
} from '@simplewebauthn/browser';

import {
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  Fingerprint,
  Sparkles,
} from 'lucide-react';

import { saveSession } from './auth/session';
// ============================================================================
// TYPES
// ============================================================================

type AuthState =
  | 'idle'
  | 'authenticating'
  | 'success'
  | 'initializing'
  | 'authenticated'
  | 'error';

interface AuthFormData {
  username: string;
  password: string;
  rememberSession: boolean;
  passwordVisible: boolean;
}

// ============================================================================
// BACKEND
// ============================================================================

const API_BASE_URL = 'http://localhost:4000';

// ============================================================================
// BACKGROUND
// ============================================================================

const AnimatedGlassBackground: React.FC<{
  isReducedMotion: boolean;
}> = ({ isReducedMotion }) => {
  return (
    <div className="fixed inset-0 overflow-hidden bg-slate-950">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.10),transparent_30%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.10),transparent_35%),linear-gradient(135deg,#020617,#0f172a,#020617)]" />

      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.8) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {!isReducedMotion && (
        <>
          <motion.div
            className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-cyan-400/[0.08] blur-3xl"
            animate={{
              x: [0, 80, 0],
              y: [0, 40, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <motion.div
            className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-blue-500/[0.08] blur-3xl"
            animate={{
              x: [0, -70, 0],
              y: [0, -40, 0],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </>
      )}

      {!isReducedMotion && (
        <motion.div
          className="absolute left-0 right-0 h-px bg-cyan-400/10"
          animate={{
            top: ['10%', '90%', '10%'],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      )}

      <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_35%,rgba(2,6,23,0.72)_100%)]" />

    </div>
  );
};

// ============================================================================
// SYSTEM STATUS
// ============================================================================

const SystemStatus: React.FC<{
  isReducedMotion: boolean;
}> = ({ isReducedMotion }) => {

  const indicators = [
    ['SYSTEM', 'READY', 'text-green-400'],
    ['NETWORK', 'SECURE', 'text-cyan-400'],
    ['ENCRYPTION', 'ACTIVE', 'text-blue-400'],
    ['CORE', 'STANDBY', 'text-amber-400'],
  ];

  return (
    <div className="absolute left-6 top-6 hidden space-y-2.5 md:block">

      {indicators.map(
        ([label, value, color], index) => (
          <motion.div
            key={label}
            initial={
              isReducedMotion
                ? {}
                : {
                    opacity: 0,
                    x: -15,
                  }
            }
            animate={
              isReducedMotion
                ? {}
                : {
                    opacity: 1,
                    x: 0,
                  }
            }
            transition={{
              delay: index * 0.08,
            }}
            className="flex items-center gap-2 font-mono text-[9px] tracking-wider"
          >

            <span className="h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />

            <span className="text-slate-600">
              {label}
            </span>

            <span className={color}>
              {value}
            </span>

          </motion.div>
        ),
      )}

    </div>
  );
};

// ============================================================================
// INITIALIZATION
// ============================================================================

const InitializationSequence: React.FC<{
  isReducedMotion: boolean;
  onComplete: () => void;
}> = ({
  isReducedMotion,
  onComplete,
}) => {

  const [
    displayedLines,
    setDisplayedLines,
  ] = useState<string[]>([]);

  const initMessages = [
    'INITIALIZING LIFEOS CORE...',
    'LOADING USER PROFILE...',
    'LOADING TASK SYSTEM...',
    'LOADING SKILL MATRIX...',
    'LOADING PROJECT NETWORK...',
    'LOADING ANALYTICS ENGINE...',
    'BOOTING AI CORE...',
    'SYSTEM READY.',
  ];

  useEffect(() => {

    let currentIndex = 0;

    const interval = setInterval(() => {

      if (
        currentIndex <
        initMessages.length
      ) {

        setDisplayedLines(
          (previous) => [
            ...previous,
            initMessages[
              currentIndex
            ],
          ],
        );

        currentIndex += 1;

      } else {

        clearInterval(interval);

        setTimeout(
          onComplete,
          800,
        );
      }

    }, isReducedMotion ? 100 : 400);

    return () =>
      clearInterval(interval);

  }, [
    isReducedMotion,
    onComplete,
  ]);

  return (
    <div className="relative z-10 flex min-h-screen items-center justify-center px-6">

      <motion.div
        initial={{
          opacity: 0,
          y: 15,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.045] p-7 shadow-2xl backdrop-blur-2xl"
      >

        <div className="mb-6 flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">

            <Sparkles
              size={18}
              className="text-cyan-400"
            />

          </div>

          <div>

            <p className="text-xs font-semibold text-white">
              LIFEOS BOOT SEQUENCE
            </p>

            <p className="mt-1 text-[9px] text-slate-500">
              Preparing your operating environment
            </p>

          </div>

        </div>

        <div className="space-y-2 font-mono text-[10px]">

          {displayedLines.map(
            (line, index) => (

              <motion.div
                key={`${line}-${index}`}
                initial={{
                  opacity: 0,
                  x: -8,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                className="flex gap-2"
              >

                <span className="text-green-400">
                  ✓
                </span>

                <span className="text-cyan-300">
                  {line}
                </span>

              </motion.div>

            ),
          )}

        </div>

      </motion.div>

    </div>
  );
};

// ============================================================================
// LOGIN FORM
// ============================================================================

const LoginForm: React.FC<{
  state: AuthState;
  isReducedMotion: boolean;
  onSubmit: (
    data: AuthFormData,
  ) => void;
  onPasskeyAuthenticated: () => void;
}> = ({
  state,
  isReducedMotion,
  onSubmit,
  onPasskeyAuthenticated,
}) => {

  const [
    formData,
    setFormData,
  ] = useState<AuthFormData>({
    username: '',
    password: '',
    rememberSession: false,
    passwordVisible: false,
  });

  const [error, setError] =
    useState('');

  const [
    passkeyState,
    setPasskeyState,
  ] = useState<
    'idle' | 'working' | 'success'
  >('idle');

  const handleInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {

    const {
      name,
      value,
      type,
      checked,
    } = event.target;

    setFormData(
      (previous) => ({
        ...previous,
        [name]:
          type === 'checkbox'
            ? checked
            : value,
      }),
    );

    setError('');
  };

  // ==========================================================================
  // REAL PASSKEY LOGIN
  // ==========================================================================

  const handlePasskeyLogin =
    async () => {

      if (
        !formData.username.trim()
      ) {

        setError(
          'Enter your username first.',
        );

        return;
      }

      if (
        !window.PublicKeyCredential
      ) {

        setError(
          'This browser does not support passkeys.',
        );

        return;
      }

      try {

        setError('');
        setPasskeyState('working');

        // --------------------------------------------------------------
        // 1. Get authentication options
        // --------------------------------------------------------------

        const optionsResponse =
          await fetch(
            `${API_BASE_URL}/api/auth/login/options`,
            {
              method: 'POST',
              headers: {
                'Content-Type':
                  'application/json',
              },
              body: JSON.stringify({
                username:
                  formData.username.trim(),
              }),
            },
          );

        const optionsData =
          await optionsResponse.json();

        if (
          !optionsResponse.ok
        ) {

          throw new Error(
            optionsData.error ||
              'Unable to start passkey login.',
          );
        }

        // --------------------------------------------------------------
        // 2. Trigger browser / OS passkey
        // --------------------------------------------------------------

        const authenticationResponse =
          await startAuthentication({
            optionsJSON:
              optionsData.options,
          });

        // --------------------------------------------------------------
        // 3. Verify passkey with backend
        // --------------------------------------------------------------

        const verifyResponse =
          await fetch(
            `${API_BASE_URL}/api/auth/login/verify`,
            {
              method: 'POST',
              headers: {
                'Content-Type':
                  'application/json',
              },
              body: JSON.stringify({
                userId:
                  optionsData.userId,
                response:
                  authenticationResponse,
              }),
            },
          );

        const verifyData =
          await verifyResponse.json();

        if (
          !verifyResponse.ok ||
          !verifyData.verified
        ) {

          throw new Error(
            verifyData.error ||
              'Passkey authentication failed.',
          );
        }

        // --------------------------------------------------------------
        // 4. Save auth
        // --------------------------------------------------------------
if (
  !verifyData.sessionToken ||
  !verifyData.userId ||
  !verifyData.expiresAt
) {
  throw new Error(
    'Authentication succeeded, but no session was returned.',
  );
}

saveSession({
  token: verifyData.sessionToken,
  userId: verifyData.userId,
  expiresAt: verifyData.expiresAt,
});
// --------------------------------------------------------------
// 5. Success
// --------------------------------------------------------------

        setPasskeyState('success');
        setError('');

        setTimeout(() => {
          onPasskeyAuthenticated();
        }, 500);

      } catch (error) {

        console.error(
          'Passkey login error:',
          error,
        );

        setPasskeyState('idle');

        setError(
          error instanceof Error
            ? error.message
            : 'Passkey login failed.',
        );
      }
    };

  const disabled =
    state === 'authenticating' ||
    state === 'initializing' ||
    state === 'authenticated' ||
    passkeyState === 'working';

  const handleSubmit = (
    event: React.FormEvent,
  ) => {

    event.preventDefault();

    if (
      !formData.username.trim()
    ) {

      setError(
        'Username is required.',
      );

      return;
    }

    if (!formData.password) {

      setError(
        'Password is required.',
      );

      return;
    }

    onSubmit(formData);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={
        isReducedMotion
          ? {}
          : {
              opacity: 0,
              y: 20,
            }
      }
      animate={
        isReducedMotion
          ? {}
          : {
              opacity: 1,
              y: 0,
            }
      }
      transition={{
        delay: 0.25,
      }}
      className="w-full"
    >

      {/* USERNAME */}

      <div className="mb-4">

        <label
          htmlFor="username"
          className="mb-2 block text-[9px] font-medium uppercase tracking-[0.18em] text-slate-500"
        >
          Username
        </label>

        <input
          id="username"
          type="text"
          name="username"
          value={formData.username}
          onChange={handleInputChange}
          disabled={disabled}
          placeholder="Enter username"
          className="h-12 w-full rounded-2xl border border-white/10 bg-black/20 px-4 text-xs text-white outline-none backdrop-blur-xl transition placeholder:text-slate-700 focus:border-cyan-400/40 focus:bg-white/[0.06] focus:ring-4 focus:ring-cyan-400/[0.06]"
        />

      </div>

      {/* PASSWORD */}

      <div className="mb-4">

        <label
          htmlFor="password"
          className="mb-2 block text-[9px] font-medium uppercase tracking-[0.18em] text-slate-500"
        >
          Password
        </label>

        <div className="relative">

          <input
            id="password"
            type={
              formData.passwordVisible
                ? 'text'
                : 'password'
            }
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            disabled={disabled}
            placeholder="Enter password"
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/20 px-4 pr-12 text-xs text-white outline-none backdrop-blur-xl transition placeholder:text-slate-700 focus:border-cyan-400/40 focus:bg-white/[0.06] focus:ring-4 focus:ring-cyan-400/[0.06]"
          />

          <button
            type="button"
            onClick={() =>
              setFormData(
                (previous) => ({
                  ...previous,
                  passwordVisible:
                    !previous.passwordVisible,
                }),
              )
            }
            disabled={disabled}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-600 transition hover:text-cyan-400"
            aria-label={
              formData.passwordVisible
                ? 'Hide password'
                : 'Show password'
            }
          >

            {formData.passwordVisible ? (
              <EyeOff size={16} />
            ) : (
              <Eye size={16} />
            )}

          </button>

        </div>

      </div>

      {/* REMEMBER SESSION */}

      <label className="mb-5 flex cursor-pointer items-center gap-2">

        <input
          type="checkbox"
          name="rememberSession"
          checked={
            formData.rememberSession
          }
          onChange={handleInputChange}
          disabled={disabled}
          className="h-3.5 w-3.5 accent-cyan-400"
        />

        <span className="text-[9px] text-slate-500">
          Remember this session
        </span>

      </label>

      {/* ERROR / SUCCESS */}

      <AnimatePresence mode="wait">

        {error && (
          <motion.div
            key={error}
            initial={{
              opacity: 0,
              y: -5,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
            }}
            className={`mb-4 rounded-xl border px-3 py-2.5 text-[9px] ${
              passkeyState ===
              'success'
                ? 'border-green-400/20 bg-green-400/[0.06] text-green-300'
                : 'border-red-400/20 bg-red-400/[0.06] text-red-300'
            }`}
          >
            {error}
          </motion.div>
        )}

      </AnimatePresence>

      {/* PASSWORD LOGIN */}

      <motion.button
        type="submit"
        disabled={disabled}
        whileHover={
          isReducedMotion
            ? {}
            : {
                scale: 1.01,
              }
        }
        whileTap={
          isReducedMotion
            ? {}
            : {
                scale: 0.99,
              }
        }
        className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-cyan-300/20 bg-cyan-400/[0.12] text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.06)] backdrop-blur-xl transition hover:border-cyan-300/40 hover:bg-cyan-400/[0.18] disabled:cursor-not-allowed disabled:opacity-40"
      >

        <LockKeyhole size={14} />

        {state === 'authenticating'
          ? 'AUTHENTICATING...'
          : 'ACCESS LIFEOS'}

      </motion.button>

      {/* DIVIDER */}

      <div className="my-5 flex items-center gap-3">

        <div className="h-px flex-1 bg-white/[0.07]" />

        <span className="text-[8px] uppercase tracking-widest text-slate-700">
          Secure Access
        </span>

        <div className="h-px flex-1 bg-white/[0.07]" />

      </div>

      {/* REAL PASSKEY LOGIN */}

      <motion.button
        type="button"
        onClick={
          handlePasskeyLogin
        }
        disabled={disabled}
        whileHover={
          isReducedMotion
            ? {}
            : {
                scale: 1.01,
              }
        }
        whileTap={
          isReducedMotion
            ? {}
            : {
                scale: 0.99,
              }
        }
        className="group flex h-12 w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] text-[10px] font-medium text-slate-300 backdrop-blur-xl transition hover:border-cyan-400/30 hover:bg-cyan-400/[0.06] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
      >

        <Fingerprint
          size={17}
          className={`transition ${
            passkeyState ===
            'success'
              ? 'text-green-400'
              : 'text-cyan-400 group-hover:text-cyan-300'
          }`}
        />

        <span>

          {passkeyState ===
          'working'
            ? 'AUTHENTICATING...'
            : passkeyState ===
                'success'
              ? 'LIFEOS UNLOCKED'
              : 'FACE / PASSKEY LOCK'}

        </span>

        <span
          className={`rounded-full border px-2 py-0.5 text-[7px] ${
            passkeyState ===
            'success'
              ? 'border-green-400/20 bg-green-400/[0.06] text-green-300'
              : 'border-cyan-400/20 bg-cyan-400/[0.06] text-cyan-300'
          }`}
        >

          {passkeyState ===
          'success'
            ? 'READY'
            : 'UNLOCK'}

        </span>

      </motion.button>

    </motion.form>
  );
};

// ============================================================================
// MAIN LIFEOS LOGIN
// ============================================================================

interface LifeOSLoginProps {
  onAuthenticated: () => void;
}

const LifeOSLogin: React.FC<
  LifeOSLoginProps
> = ({
  onAuthenticated,
}) => {

  const [
    authState,
    setAuthState,
  ] = useState<AuthState>('idle');

  const [
    isReducedMotion,
    setIsReducedMotion,
  ] = useState(false);

  useEffect(() => {

    const mediaQuery =
      window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      );

    setIsReducedMotion(
      mediaQuery.matches,
    );

    const handler = (
      event: MediaQueryListEvent,
    ) => {

      setIsReducedMotion(
        event.matches,
      );
    };

    mediaQuery.addEventListener(
      'change',
      handler,
    );

    return () =>
      mediaQuery.removeEventListener(
        'change',
        handler,
      );

  }, []);

  // --------------------------------------------------------------------------
  // PASSWORD LOGIN
  // --------------------------------------------------------------------------

  const handleLogin = useCallback(
    (
      formData: AuthFormData,
    ) => {

      setAuthState(
        'authenticating',
      );

      setTimeout(() => {

        if (
          formData.username &&
          formData.password
        ) {

          setAuthState('success');

          setTimeout(() => {

            setAuthState(
              'initializing',
            );

          }, 800);

        } else {

          setAuthState('error');

        }

      }, 1200);

    },
    [],
  );

  // --------------------------------------------------------------------------
  // PASSKEY SUCCESS
  // --------------------------------------------------------------------------

  const handlePasskeyAuthenticated =
    useCallback(() => {

      setAuthState(
        'initializing',
      );

    }, []);

  // --------------------------------------------------------------------------
  // INITIALIZATION COMPLETE
  // --------------------------------------------------------------------------

  const handleInitializationComplete =
    useCallback(() => {

      setAuthState(
        'authenticated',
      );

      onAuthenticated();

    }, [onAuthenticated]);

  if (
    authState ===
      'initializing' ||
    authState ===
      'authenticated'
  ) {

    return (
      <div className="fixed inset-0">

        <AnimatedGlassBackground
          isReducedMotion={
            isReducedMotion
          }
        />

        <InitializationSequence
          isReducedMotion={
            isReducedMotion
          }
          onComplete={
            handleInitializationComplete
          }
        />

      </div>
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden">

      <AnimatedGlassBackground
        isReducedMotion={
          isReducedMotion
        }
      />

      <SystemStatus
        isReducedMotion={
          isReducedMotion
        }
      />

      {/* SECURITY BADGE */}

      <div className="absolute right-6 top-6 hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-2 backdrop-blur-xl md:flex">

        <ShieldCheck
          size={13}
          className="text-green-400"
        />

        <span className="text-[8px] uppercase tracking-widest text-slate-500">
          Protected Environment
        </span>

      </div>

      {/* MAIN */}

      <main className="relative z-10 flex min-h-screen items-center justify-center px-5 py-8">

        <motion.div
          initial={
            isReducedMotion
              ? {}
              : {
                  opacity: 0,
                  scale: 0.96,
                  y: 12,
                }
          }
          animate={
            isReducedMotion
              ? {}
              : {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }
          }
          transition={{
            duration: 0.55,
            ease: 'easeOut',
          }}
          className="w-full max-w-md"
        >

          {/* GLASS CARD */}

          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.12] bg-white/[0.045] p-7 shadow-[0_25px_100px_rgba(0,0,0,0.45)] backdrop-blur-3xl sm:p-9">

            <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

            {/* LOGO */}

            <div className="mb-7 flex flex-col items-center text-center">

              <motion.div
                animate={
                  isReducedMotion
                    ? {}
                    : {
                        y: [0, -4, 0],
                      }
                }
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/[0.07] shadow-[0_0_40px_rgba(34,211,238,0.08)]"
              >

                <span className="font-mono text-2xl font-bold text-cyan-300">
                  ⌘
                </span>

              </motion.div>

              <h1 className="text-4xl font-semibold tracking-[0.12em] text-white">
                LIFEOS
              </h1>

              <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-slate-500">
                Personal Cyber Operating System
              </p>

              <div className="mt-4 flex items-center gap-2 rounded-full border border-green-400/10 bg-green-400/[0.04] px-3 py-1.5">

                <span className="h-1.5 w-1.5 rounded-full bg-green-400" />

                <span className="text-[7px] uppercase tracking-[0.18em] text-green-400/80">
                  System Ready
                </span>

              </div>

            </div>

            {/* FORM */}

            <LoginForm
              state={authState}
              isReducedMotion={
                isReducedMotion
              }
              onSubmit={handleLogin}
              onPasskeyAuthenticated={
                handlePasskeyAuthenticated
              }
            />

            {/* FOOTER */}

            <div className="mt-6 border-t border-white/[0.06] pt-5 text-center">

              <p className="text-[8px] leading-relaxed text-slate-700">

                LIFEOS SECURITY LAYER
                <br />

                Authentication methods are protected
                and handled by the system.

              </p>

            </div>

          </div>

          <p className="mt-4 text-center font-mono text-[7px] uppercase tracking-[0.2em] text-slate-800">
            LIFEOS • PRIVATE PERSONAL ENVIRONMENT
          </p>

        </motion.div>

      </main>

    </div>
  );
};

export default LifeOSLogin;
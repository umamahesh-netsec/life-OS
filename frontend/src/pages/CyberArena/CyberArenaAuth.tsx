import { useState } from 'react';
import { LockKeyhole, ShieldCheck, Eye, EyeOff } from 'lucide-react';

interface CyberArenaAuthProps {
  onAuthenticated: () => void;
}

const securityQuestions = [
  'What was your first programming language?',
  'What was your first cybersecurity tool?',
  'What is your favorite Linux distribution?',
  'What cybersecurity skill do you want to master first?',
  'What is your dream cybersecurity role?',
];

function CyberArenaAuth({
  onAuthenticated,
}: CyberArenaAuthProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState('');

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError('');

    if (
      !username.trim() ||
      !password ||
      !question ||
      !answer.trim()
    ) {
      setError('All security access fields are required.');
      return;
    }

    /*
      FRONTEND PROTOTYPE ONLY

      Real authentication will be implemented later through:

      React
        ↓
      Backend API
        ↓
      Database
        ↓
      Password hash verification
        ↓
      Session / token

      Never store passwords or security answers
      directly in localStorage.
    */

    if (rememberMe) {
      localStorage.setItem(
        'cyberArenaRemembered',
        'true'
      );
    }

    onAuthenticated();
  };

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto flex min-h-[85vh] max-w-5xl items-center justify-center">
        <section className="w-full max-w-md">
          {/* Security header */}
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/5">
              <ShieldCheck
                size={30}
                className="text-cyan-400"
              />
            </div>

            <p className="mt-5 font-mono text-[10px] tracking-[0.35em] text-cyan-400">
              LIFEOS / CYBER DIVISION
            </p>

            <h1 className="mt-3 font-mono text-3xl font-bold tracking-wider">
              CYBER ARENA CLUB
            </h1>

            <p className="mt-3 font-mono text-xs leading-relaxed text-slate-500">
              Secure access to your cybersecurity
              training environment.
            </p>
          </div>

          {/* Access panel */}
          <div className="rounded-xl border border-cyan-400/10 bg-slate-900/60 p-6 shadow-2xl">
            <div className="mb-6 flex items-center gap-3 border-b border-white/5 pb-4">
              <LockKeyhole
                size={16}
                className="text-cyan-400"
              />

              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-400">
                  SECURE ACCESS
                </p>

                <p className="mt-1 font-mono text-[9px] text-slate-600">
                  AUTHENTICATION REQUIRED
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* Username */}
              <div>
                <label className="mb-2 block font-mono text-[10px] tracking-wider text-slate-500">
                  USERNAME
                </label>

                <input
                  type="text"
                  value={username}
                  onChange={(event) =>
                    setUsername(event.target.value)
                  }
                  placeholder="Enter username"
                  autoComplete="username"
                  className="w-full rounded-md border border-white/10 bg-slate-950 px-4 py-3 font-mono text-sm text-white outline-none transition placeholder:text-slate-700 focus:border-cyan-400/40"
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block font-mono text-[10px] tracking-wider text-slate-500">
                  PASSWORD
                </label>

                <div className="relative">
                  <input
                    type={
                      showPassword
                        ? 'text'
                        : 'password'
                    }
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    placeholder="Enter password"
                    autoComplete="current-password"
                    className="w-full rounded-md border border-white/10 bg-slate-950 px-4 py-3 pr-12 font-mono text-sm text-white outline-none transition placeholder:text-slate-700 focus:border-cyan-400/40"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        (current) => !current
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 transition hover:text-cyan-400"
                    aria-label={
                      showPassword
                        ? 'Hide password'
                        : 'Show password'
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={16} />
                    ) : (
                      <Eye size={16} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember */}
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) =>
                    setRememberMe(
                      event.target.checked
                    )
                  }
                  className="h-4 w-4 accent-cyan-400"
                />

                <span className="font-mono text-[10px] text-slate-500">
                  REMEMBER ACCESS
                </span>
              </label>

              {/* Security question */}
              <div>
                <label className="mb-2 block font-mono text-[10px] tracking-wider text-slate-500">
                  SECURITY QUESTION
                </label>

                <select
                  value={question}
                  onChange={(event) =>
                    setQuestion(event.target.value)
                  }
                  className="w-full rounded-md border border-white/10 bg-slate-950 px-4 py-3 font-mono text-xs text-white outline-none focus:border-cyan-400/40"
                >
                  <option value="">
                    SELECT SECURITY QUESTION
                  </option>

                  {securityQuestions.map(
                    (securityQuestion) => (
                      <option
                        key={securityQuestion}
                        value={securityQuestion}
                      >
                        {securityQuestion}
                      </option>
                    )
                  )}
                </select>
              </div>

              {/* Answer */}
              <div>
                <label className="mb-2 block font-mono text-[10px] tracking-wider text-slate-500">
                  SECURITY ANSWER
                </label>

                <input
                  type="text"
                  value={answer}
                  onChange={(event) =>
                    setAnswer(event.target.value)
                  }
                  placeholder="Enter security answer"
                  autoComplete="off"
                  className="w-full rounded-md border border-white/10 bg-slate-950 px-4 py-3 font-mono text-sm text-white outline-none transition placeholder:text-slate-700 focus:border-cyan-400/40"
                />
              </div>

              {/* Error */}
              {error && (
                <div className="rounded-md border border-red-400/10 bg-red-400/5 px-4 py-3">
                  <p className="font-mono text-[10px] text-red-400">
                    ACCESS ERROR: {error}
                  </p>
                </div>
              )}

              {/* Enter */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-cyan-400 px-5 py-3 font-mono text-xs font-bold tracking-[0.15em] text-slate-950 transition hover:bg-cyan-300"
              >
                <LockKeyhole size={15} />
                ENTER CYBER ARENA
              </button>
            </form>
          </div>

          {/* Security notice */}
          <p className="mt-5 text-center font-mono text-[9px] leading-relaxed text-slate-700">
            CYBER ARENA // TRAINING ENVIRONMENT //
            AUTHENTICATION LAYER
          </p>
        </section>
      </div>
    </main>
  );
}

export default CyberArenaAuth;
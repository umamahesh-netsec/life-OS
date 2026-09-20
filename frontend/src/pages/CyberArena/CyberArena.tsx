import {
  Shield,
  Terminal,
  Bug,
  Network,
  Trophy,
  Bot,
} from 'lucide-react';

interface CyberArenaProps {
  onLogout: () => void;
}

const rooms = [
  {
    title: 'CTF ARENA',
    description:
      'Challenge yourself with cybersecurity problems.',
    icon: Trophy,
    status: 'READY',
  },
  {
    title: 'SOC ROOM',
    description:
      'Analyze logs, alerts and simulated incidents.',
    icon: Shield,
    status: 'READY',
  },
  {
    title: 'PENTEST ROOM',
    description:
      'Practice security testing in isolated labs.',
    icon: Terminal,
    status: 'READY',
  },
  {
    title: 'BUG BOUNTY',
    description:
      'Practice vulnerability discovery and reporting.',
    icon: Bug,
    status: 'READY',
  },
  {
    title: 'NETWORK ROOM',
    description:
      'Investigate protocols, packets and network behavior.',
    icon: Network,
    status: 'READY',
  },
  {
    title: 'AI VS ME',
    description:
      'Compete against your local AI cybersecurity opponent.',
    icon: Bot,
    status: 'OLLAMA',
  },
];

function CyberArena({
  onLogout,
}: CyberArenaProps) {
  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      {/* Header */}
      <div className="mb-10 flex flex-col gap-5 border-b border-cyan-400/10 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-cyan-400">
            LIFEOS / CYBER DIVISION
          </p>

          <h1 className="mt-3 font-mono text-4xl font-bold tracking-wider">
            CYBER ARENA CLUB
          </h1>

          <p className="mt-2 max-w-2xl font-mono text-sm leading-relaxed text-slate-500">
            Your private cybersecurity training
            environment. Practice. Compete. Analyze.
            Improve.
          </p>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="rounded-md border border-red-400/10 px-4 py-2 font-mono text-[10px] tracking-wider text-red-400/70 transition hover:border-red-400/30 hover:text-red-400"
        >
          LOCK ARENA
        </button>
      </div>

      {/* Status */}
      <section className="mb-8 grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border border-cyan-400/10 bg-slate-900/50 p-5">
          <p className="font-mono text-[9px] tracking-[0.2em] text-slate-600">
            ARENA STATUS
          </p>

          <p className="mt-2 font-mono text-lg font-bold text-green-400">
            ONLINE
          </p>
        </div>

        <div className="rounded-lg border border-cyan-400/10 bg-slate-900/50 p-5">
          <p className="font-mono text-[9px] tracking-[0.2em] text-slate-600">
            CTF SCORE
          </p>

          <p className="mt-2 font-mono text-lg font-bold text-cyan-400">
            0
          </p>
        </div>

        <div className="rounded-lg border border-cyan-400/10 bg-slate-900/50 p-5">
          <p className="font-mono text-[9px] tracking-[0.2em] text-slate-600">
            CHALLENGES
          </p>

          <p className="mt-2 font-mono text-lg font-bold text-cyan-400">
            0
          </p>
        </div>

        <div className="rounded-lg border border-cyan-400/10 bg-slate-900/50 p-5">
          <p className="font-mono text-[9px] tracking-[0.2em] text-slate-600">
            AI ENGINE
          </p>

          <p className="mt-2 font-mono text-lg font-bold text-cyan-400">
            LOCAL
          </p>
        </div>
      </section>

      {/* Rooms */}
      <section>
        <div className="mb-5">
          <p className="font-mono text-[10px] tracking-[0.25em] text-cyan-400">
            TRAINING ENVIRONMENTS
          </p>

          <h2 className="mt-2 font-mono text-xl font-bold">
            SELECT ARENA
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {rooms.map((room) => {
            const Icon = room.icon;

            return (
              <button
                key={room.title}
                type="button"
                className="group rounded-xl border border-cyan-400/10 bg-slate-900/40 p-6 text-left transition hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-cyan-400/5"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-cyan-400/10 bg-cyan-400/5">
                    <Icon
                      size={21}
                      className="text-cyan-400"
                    />
                  </div>

                  <span className="font-mono text-[9px] text-green-400">
                    {room.status}
                  </span>
                </div>

                <h3 className="mt-6 font-mono text-sm font-bold tracking-wider text-white">
                  {room.title}
                </h3>

                <p className="mt-2 font-mono text-xs leading-relaxed text-slate-600">
                  {room.description}
                </p>

                <p className="mt-6 font-mono text-[9px] tracking-wider text-cyan-400 opacity-60 transition group-hover:opacity-100">
                  ENTER ROOM →
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default CyberArena;
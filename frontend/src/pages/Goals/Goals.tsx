import { useState } from 'react';

type GoalType = 'SHORT_TERM' | 'LONG_TERM';

type GoalStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';

interface Goal {
  id: number;
  title: string;
  description: string;
  type: GoalType;
  status: GoalStatus;
  progress: number;
  targetDate: string;
  milestones: string[];
}

const initialGoals: Goal[] = [
  {
    id: 1,
    title: 'Learn Linux',
    description: 'Build practical Linux administration and security skills.',
    type: 'SHORT_TERM',
    status: 'IN_PROGRESS',
    progress: 45,
    targetDate: '2026-09-15',
    milestones:[
        'Linux filesystem',
        'Users and permissions',
        'Networking commands',
        'Shell Scripting',
    ],
  },
  {
    id: 2,
    title: 'Complete LifeOS',
    description: 'Build the personal management system from scratch.',
    type: 'SHORT_TERM',
    status: 'IN_PROGRESS',
    progress: 35,
    targetDate: '2026-12-31',
    milestones:[
        'Frontend development',
        'Backend development',
        'Database integration',
        'Ollama integration',
        'Security testing',
    ]
  },
  {
    id: 3,
    title: 'Become a Cybersecurity Professional',
    description:
      'Build a professional cybersecurity career roadmap from college completion to an international cybersecurity role.',
    type: 'LONG_TERM',
    status: 'IN_PROGRESS',
    progress: 15,
    targetDate: '2030-06-30',
    milestones: [
        'Collage foundation',
        'Cybersecurity fundatmentals',
        'Practical labs and projects',
        'Interships and certifications',
        'International job preparations',
    ],
  },
];

function Goals() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);

  const updateProgress = (id: number, progress: number) => {
    setGoals((currentGoals) =>
      currentGoals.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              progress,
              status: progress >= 100 ? 'COMPLETED' : 'IN_PROGRESS',
            }
          : goal
      )
    );
  };

  const shortTermGoals = goals.filter(
    (goal) => goal.type === 'SHORT_TERM'
  );

  const longTermGoals = goals.filter(
    (goal) => goal.type === 'LONG_TERM'
  );

  const GoalCard = ({ goal }: { goal: Goal }) => (
    <article className="rounded-lg border border-cyan-400/10 bg-slate-900/50 p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[9px] tracking-[0.2em] text-slate-600">
            {goal.type}
          </p>

          <h2 className="mt-2 font-mono text-lg font-bold text-white">
            {goal.title}
          </h2>
        </div>

        <span
          className={`rounded px-2 py-1 font-mono text-[9px] ${
            goal.status === 'COMPLETED'
              ? 'bg-green-400/10 text-green-400'
              : 'bg-cyan-400/10 text-cyan-400'
          }`}
        >
          {goal.status}
        </span>
      </div>

      <p className="mt-4 font-mono text-xs leading-relaxed text-slate-500">
        {goal.description}
      </p>

      <div className="mt-5">
        <div className="mb-2 flex justify-between font-mono text-[10px]">
          <span className="text-slate-500">PROGRESS</span>
          <span className="text-cyan-400">{goal.progress}%</span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full bg-cyan-400 transition-all duration-500"
            style={{ width: `${goal.progress}%` }}
          />
        </div>
      </div>

<div className="mt-5 border-t border-white/5 pt-4">
  <p className="font-mono text-[9px] tracking-[0.2em] text-slate-600">
    MILESTONES
  </p>

  <div className="mt-3 space-y-2">
    {goal.milestones.map((milestone, index) => (
      <div
        key={milestone}
        className="flex items-center gap-3 font-mono text-xs text-slate-400"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400/20 text-[9px] text-cyan-400">
          {index + 1}
        </span>

        <span>{milestone}</span>
      </div>
    ))}
  </div>
</div>

      <div className="mt-5 flex items-center justify-between">
        <span className="font-mono text-[9px] text-slate-600">
          TARGET: {goal.targetDate}
        </span>

        {goal.progress < 100 && (
          <button
            type="button"
            onClick={() =>
              updateProgress(
                goal.id,
                Math.min(goal.progress + 10, 100)
              )
            }
            className="rounded border border-cyan-400/20 px-3 py-1.5 font-mono text-[9px] text-cyan-400 transition hover:bg-cyan-400/10"
          >
            +10%
          </button>
        )}
      </div>
    </article>
  );

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      {/* Header */}
      <div className="mb-10">
        <p className="font-mono text-xs tracking-[0.3em] text-cyan-400">
          LIFEOS / GOALS
        </p>

        <h1 className="mt-3 font-mono text-4xl font-bold tracking-wider">
          GOAL CONTROL
        </h1>

        <p className="mt-2 max-w-3xl font-mono text-sm leading-relaxed text-slate-500">
          Define what you want to accomplish, track progress, and connect
          your goals with tasks and skills.
        </p>
      </div>

      {/* Short-term */}
      <section>
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-cyan-400" />

          <h2 className="font-mono text-sm tracking-[0.2em] text-cyan-400">
            SHORT-TERM GOALS
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {shortTermGoals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      </section>

      {/* Long-term */}
      <section className="mt-10">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-cyan-400" />

          <h2 className="font-mono text-sm tracking-[0.2em] text-cyan-400">
            LONG-TERM GOALS
          </h2>
        </div>

        <div className="grid gap-5">
          {longTermGoals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Goals;
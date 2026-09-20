import { useEffect, useState } from 'react';

import type {
  Task,
  TaskPriority,
  TaskStatus,
} from '../../data/lifeosData';

import {
  loadTasks,
  saveTasks,
} from '../../storage/taskStorage';



const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Study Linux permissions',
    description: 'Practice chmod, chown and file permissions.',
    priority: 'HIGH',
    status: 'NEED_TO_DO',
    goalId: 1,
    milestone: 'Linux fundamentals',
    dueDate: '2026-08-20',
  },
  {
    id: 2,
    title: 'Complete LifeOS frontend',
    description: 'Build the LifeOS task management interface.',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    goalId: 2,
    milestone: 'Frontend development',
    dueDate: '2026-08-30',
  },
  {
    id: 3,
    title: 'Practice networking',
    description: 'Revise TCP/IP and subnetting.',
    priority: 'MEDIUM',
    status: 'DONE',
    goalId: 3,
    milestone: 'Networking foundation',
    dueDate: '2026-08-18',
  },
];

const goals = [
  {
    id: 1,
    title: 'Learn Linux',
    milestones: [
      'Linux fundamentals',
      'Users and permissions',
      'Linux networking',
      'Shell scripting',
    ],
  },
  {
    id: 2,
    title: 'Complete LifeOS',
    milestones: [
      'Frontend development',
      'Backend development',
      'Database',
      'Ollama integration',
      'Security testing',
    ],
  },
  {
    id: 3,
    title: 'Become a Cybersecurity Professional',
    milestones: [
      'College foundation',
      'Cybersecurity fundamentals',
      'Networking foundation',
      'Practical labs and projects',
      'Internships and certifications',
      'International job preparation',
    ],
  },
];

function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(
  () => loadTasks() ?? initialTasks,
);
useEffect(() => {
  saveTasks(tasks);
}, [tasks]);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [newTaskPriority, setNewTaskPriority] =
    useState<TaskPriority>('MEDIUM');
  const [newTaskGoalId, setNewTaskGoalId] = useState<number | undefined>(
    undefined
  );
  const [newTaskMilestone, setNewTaskMilestone] = useState('');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');

  const createTask = () => {
    if (!newTaskTitle.trim()) {
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: newTaskTitle.trim(),
      description: newTaskDescription.trim(),
      priority: newTaskPriority,
      status: 'NEED_TO_DO',
      goalId: newTaskGoalId,
      milestone: newTaskMilestone || undefined,
      dueDate: newTaskDueDate || undefined,
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);

    resetForm();
  };

  const startEditingTask = (task: Task) => {
    setEditingTaskId(task.id);

    setNewTaskTitle(task.title);
    setNewTaskDescription(task.description);
    setNewTaskPriority(task.priority);
    setNewTaskGoalId(task.goalId);
    setNewTaskMilestone(task.milestone ?? '');
    setNewTaskDueDate(task.dueDate ?? '');

    setShowCreateForm(true);
  };

  const updateTask = () => {
    if (!editingTaskId || !newTaskTitle.trim()) {
      return;
    }

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === editingTaskId
          ? {
              ...task,
              title: newTaskTitle.trim(),
              description: newTaskDescription.trim(),
              priority: newTaskPriority,
              goalId: newTaskGoalId,
              milestone: newTaskMilestone || undefined,
              dueDate: newTaskDueDate || undefined,
            }
          : task
      )
    );

    resetForm();
  };

  const deleteTask = (id: number) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id)
    );
  };

  const resetForm = () => {
    setEditingTaskId(null);
    setNewTaskTitle('');
    setNewTaskDescription('');
    setNewTaskPriority('MEDIUM');
    setNewTaskGoalId(undefined);
    setNewTaskMilestone('');
    setNewTaskDueDate('');
    setShowCreateForm(false);
  };

  const moveTask = (id: number, status: TaskStatus) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status,
            }
          : task
      )
    );
  };

  const getGoalName = (goalId?: number) => {
    const goal = goals.find((item) => item.id === goalId);

    return goal?.title ?? 'No goal linked';
  };

  const getMilestones = (goalId?: number) => {
    const goal = goals.find((item) => item.id === goalId);

    return goal?.milestones ?? [];
  };

  const columns: {
    status: TaskStatus;
    title: string;
  }[] = [
    {
      status: 'NEED_TO_DO',
      title: 'NEED TO DO',
    },
    {
      status: 'IN_PROGRESS',
      title: 'IN PROGRESS',
    },
    {
      status: 'DONE',
      title: 'DONE',
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs tracking-[0.3em] text-cyan-400">
            LIFEOS / TASK MANAGEMENT
          </p>

          <h1 className="mt-3 font-mono text-4xl font-bold tracking-wider">
            TASKS
          </h1>

          <p className="mt-2 font-mono text-sm text-slate-500">
            Manage your work, priorities, milestones and deadlines.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (showCreateForm) {
              resetForm();
            } else {
              setShowCreateForm(true);
            }
          }}
          className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 font-mono text-xs tracking-wider text-cyan-400 transition hover:bg-cyan-400/20"
        >
          {showCreateForm
            ? 'CLOSE FORM'
            : '+ CREATE TASK'}
        </button>
      </div>

      {/* Create / Edit Form */}
      {showCreateForm && (
        <section className="mb-8 rounded-lg border border-cyan-400/10 bg-slate-900/50 p-6">
          <div className="mb-6">
            <p className="font-mono text-xs tracking-[0.25em] text-cyan-400">
              {editingTaskId ? 'EDIT TASK' : 'NEW TASK'}
            </p>

            <h2 className="mt-2 font-mono text-xl font-bold">
              {editingTaskId ? 'UPDATE TASK' : 'CREATE TASK'}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Title */}
            <div className="md:col-span-2">
              <label className="mb-2 block font-mono text-[10px] tracking-wider text-slate-500">
                TASK TITLE
              </label>

              <input
                type="text"
                value={newTaskTitle}
                onChange={(event) =>
                  setNewTaskTitle(event.target.value)
                }
                placeholder="Enter task title"
                className="w-full rounded-md border border-white/10 bg-slate-950 px-4 py-3 font-mono text-sm text-white outline-none placeholder:text-slate-700 focus:border-cyan-400/40"
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="mb-2 block font-mono text-[10px] tracking-wider text-slate-500">
                DESCRIPTION
              </label>

              <textarea
                value={newTaskDescription}
                onChange={(event) =>
                  setNewTaskDescription(event.target.value)
                }
                placeholder="Describe what needs to be done"
                rows={4}
                className="w-full resize-none rounded-md border border-white/10 bg-slate-950 px-4 py-3 font-mono text-sm text-white outline-none placeholder:text-slate-700 focus:border-cyan-400/40"
              />
            </div>

            {/* Goal */}
            <div>
              <label className="mb-2 block font-mono text-[10px] tracking-wider text-slate-500">
                LINKED GOAL
              </label>

              <select
                value={newTaskGoalId ?? ''}
                onChange={(event) => {
                  const value = event.target.value;

                  setNewTaskGoalId(
                    value === '' ? undefined : Number(value)
                  );

                  setNewTaskMilestone('');
                }}
                className="w-full rounded-md border border-white/10 bg-slate-950 px-4 py-3 font-mono text-sm text-white outline-none focus:border-cyan-400/40"
              >
                <option value="">NO GOAL</option>

                {goals.map((goal) => (
                  <option key={goal.id} value={goal.id}>
                    {goal.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Milestone */}
            <div>
              <label className="mb-2 block font-mono text-[10px] tracking-wider text-slate-500">
                MILESTONE
              </label>

              <select
                value={newTaskMilestone}
                onChange={(event) =>
                  setNewTaskMilestone(event.target.value)
                }
                disabled={!newTaskGoalId}
                className="w-full rounded-md border border-white/10 bg-slate-950 px-4 py-3 font-mono text-sm text-white outline-none focus:border-cyan-400/40 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <option value="">NO MILESTONE</option>

                {getMilestones(newTaskGoalId).map((milestone) => (
                  <option key={milestone} value={milestone}>
                    {milestone}
                  </option>
                ))}
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="mb-2 block font-mono text-[10px] tracking-wider text-slate-500">
                PRIORITY
              </label>

              <select
                value={newTaskPriority}
                onChange={(event) =>
                  setNewTaskPriority(
                    event.target.value as TaskPriority
                  )
                }
                className="w-full rounded-md border border-white/10 bg-slate-950 px-4 py-3 font-mono text-sm text-white outline-none focus:border-cyan-400/40"
              >
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
              </select>
            </div>

            {/* Due Date */}
            <div>
              <label className="mb-2 block font-mono text-[10px] tracking-wider text-slate-500">
                DUE DATE
              </label>

              <input
                type="date"
                value={newTaskDueDate}
                onChange={(event) =>
                  setNewTaskDueDate(event.target.value)
                }
                className="w-full rounded-md border border-white/10 bg-slate-950 px-4 py-3 font-mono text-sm text-white outline-none focus:border-cyan-400/40"
              />
            </div>
          </div>

          {/* Form actions */}
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={
                editingTaskId ? updateTask : createTask
              }
              disabled={!newTaskTitle.trim()}
              className="rounded-md bg-cyan-400 px-5 py-3 font-mono text-xs font-bold tracking-wider text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-30"
            >
              {editingTaskId
                ? 'UPDATE TASK'
                : 'CREATE TASK'}
            </button>

            <button
              type="button"
              onClick={resetForm}
              className="rounded-md border border-white/10 px-5 py-3 font-mono text-xs tracking-wider text-slate-500 transition hover:text-white"
            >
              CANCEL
            </button>
          </div>
        </section>
      )}

      {/* Statistics */}
      <div className="mb-8 grid gap-4 md:grid-cols-3">
        {columns.map((column) => {
          const count = tasks.filter(
            (task) => task.status === column.status
          ).length;

          return (
            <div
              key={column.status}
              className="rounded-lg border border-cyan-400/10 bg-slate-900/50 p-5"
            >
              <p className="font-mono text-[10px] tracking-[0.2em] text-slate-500">
                {column.title}
              </p>

              <p className="mt-2 font-mono text-3xl font-bold text-cyan-400">
                {count}
              </p>
            </div>
          );
        })}
      </div>

      {/* Kanban Board */}
      <div className="grid gap-5 lg:grid-cols-3">
        {columns.map((column) => {
          const columnTasks = tasks.filter(
            (task) => task.status === column.status
          );

          return (
            <section
              key={column.status}
              className="min-h-96 rounded-lg border border-cyan-400/10 bg-slate-900/30 p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-mono text-xs tracking-[0.2em] text-cyan-400">
                  {column.title}
                </h2>

                <span className="font-mono text-xs text-slate-600">
                  {columnTasks.length}
                </span>
              </div>

              <div className="space-y-3">
                {columnTasks.length === 0 && (
                  <div className="rounded-md border border-dashed border-white/5 p-6 text-center">
                    <p className="font-mono text-[10px] text-slate-700">
                      NO TASKS
                    </p>
                  </div>
                )}

                {columnTasks.map((task) => (
                  <article
                    key={task.id}
                    className="rounded-lg border border-white/5 bg-slate-950/70 p-4 transition hover:border-cyan-400/20"
                  >
                    {/* Title + Priority */}
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-mono text-sm font-bold text-white">
                        {task.title}
                      </h3>

                      <span
                        className={`shrink-0 rounded px-2 py-1 font-mono text-[9px] ${
                          task.priority === 'HIGH'
                            ? 'bg-red-400/10 text-red-400'
                            : task.priority === 'MEDIUM'
                              ? 'bg-yellow-400/10 text-yellow-400'
                              : 'bg-green-400/10 text-green-400'
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-3 font-mono text-xs leading-relaxed text-slate-500">
                      {task.description || 'No description'}
                    </p>

                    {/* Goal */}
                    <div className="mt-4 border-t border-white/5 pt-3">
                      <p className="font-mono text-[9px] tracking-wider text-slate-600">
                        GOAL
                      </p>

                      <p className="mt-1 font-mono text-[10px] text-cyan-400">
                        {getGoalName(task.goalId)}
                      </p>
                    </div>

                    {/* Milestone */}
                    <div className="mt-3">
                      <p className="font-mono text-[9px] tracking-wider text-slate-600">
                        MILESTONE
                      </p>

                      <p className="mt-1 font-mono text-[10px] text-slate-400">
                        {task.milestone ?? 'No milestone'}
                      </p>
                    </div>

                    {/* Due date */}
                    <div className="mt-3">
                      <p className="font-mono text-[9px] tracking-wider text-slate-600">
                        DUE DATE
                      </p>

                      <p className="mt-1 font-mono text-[10px] text-slate-400">
                        {task.dueDate ?? 'No due date'}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {task.status !== 'NEED_TO_DO' && (
                        <button
                          type="button"
                          onClick={() =>
                            moveTask(task.id, 'NEED_TO_DO')
                          }
                          className="rounded border border-white/10 px-2 py-1 font-mono text-[9px] text-slate-500 transition hover:text-cyan-400"
                        >
                          TO DO
                        </button>
                      )}

                      {task.status !== 'IN_PROGRESS' && (
                        <button
                          type="button"
                          onClick={() =>
                            moveTask(task.id, 'IN_PROGRESS')
                          }
                          className="rounded border border-white/10 px-2 py-1 font-mono text-[9px] text-slate-500 transition hover:text-cyan-400"
                        >
                          START
                        </button>
                      )}

                      {task.status !== 'DONE' && (
                        <button
                          type="button"
                          onClick={() =>
                            moveTask(task.id, 'DONE')
                          }
                          className="rounded border border-white/10 px-2 py-1 font-mono text-[9px] text-slate-500 transition hover:text-green-400"
                        >
                          COMPLETE
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => startEditingTask(task)}
                        className="rounded border border-cyan-400/10 px-2 py-1 font-mono text-[9px] text-slate-500 transition hover:text-cyan-400"
                      >
                        EDIT
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteTask(task.id)}
                        className="rounded border border-red-400/10 px-2 py-1 font-mono text-[9px] text-red-400/60 transition hover:border-red-400/30 hover:text-red-400"
                      >
                        DELETE
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}

export default Tasks;
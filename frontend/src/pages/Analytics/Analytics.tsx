import { NavLink } from 'react-router-dom';

import {
  BarChart3,
  CalendarDays,
  CheckSquare,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Shield,
  Target,
  Users,
  Trophy,
  Crosshair,
  Bug,
  Terminal,
  Swords,
} from 'lucide-react';

const navigation = [
  {
    label: 'COMMAND CENTER',
    icon: LayoutDashboard,
    path: '/command-center',
  },
  {
    label: 'GOALS',
    icon: Target,
    path: '/goals',
  },
  {
    label: 'TASKS',
    icon: CheckSquare,
    path: '/tasks',
  },
  {
    label: 'PROJECTS',
    icon: FolderKanban,
    path: '/projects',
  },
  {
    label: 'ASSIGNMENTS',
    icon: GraduationCap,
    path: '/assignments',
  },
  {
    label: 'SCHEDULE',
    icon: CalendarDays,
    path: '/schedule',
  },
  {
    label: 'SKILLS',
    icon: Target,
    path: '/skills',
  },
  {
    label: 'ATTENDANCE',
    icon: Users,
    path: '/attendance',
  },
  {
    label: 'ANALYTICS',
    icon: BarChart3,
    path: '/analytics',
  },
];

const cyberNavigation = [
  {
    label: 'ARENA DASHBOARD',
    icon: Trophy,
    path: '/cyber-arena',
  },
  {
    label: 'CTF CHALLENGES',
    icon: Swords,
    path: '/cyber-arena/ctf',
  },
  {
    label: 'SOC LAB',
    icon: Terminal,
    path: '/cyber-arena/soc',
  },
  {
    label: 'PENTEST LAB',
    icon: Crosshair,
    path: '/cyber-arena/pentest',
  },
  {
    label: 'BUG BOUNTY',
    icon: Bug,
    path: '/cyber-arena/bug-bounty',
  },
];

interface SidebarProps {
  immersiveMode?: boolean;
}

function Sidebar({
  immersiveMode = false,
}: SidebarProps) {
  return (
    <aside
      className={
        immersiveMode
          ? 'pointer-events-none fixed left-3 top-3 bottom-3 z-50 flex w-60 -translate-x-[130%] flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] opacity-0 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-all duration-500'
          : 'fixed left-3 top-3 bottom-3 z-50 flex w-60 translate-x-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] opacity-100 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-all duration-500'
      }
    >
      {/* Glass highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

      {/* Logo */}
      <div className="border-b border-white/10 px-6 py-6">
        <p className="text-xl font-semibold tracking-[0.25em] text-white">
          LIFE<span className="text-cyan-400">OS</span>
        </p>

        <p className="mt-1 text-[8px] tracking-[0.2em] text-slate-500">
          PERSONAL OPERATING SYSTEM
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-5">
        <p className="mb-3 px-3 text-[8px] font-medium tracking-[0.25em] text-slate-600">
          SYSTEM
        </p>

        <div className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[10px] transition-all ${
                    isActive
                      ? 'border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 shadow-[0_0_25px_rgba(34,211,238,0.08)]'
                      : 'text-slate-500 hover:bg-white/[0.05] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={15}
                      className={
                        isActive
                          ? 'text-cyan-400'
                          : 'text-slate-500'
                      }
                    />

                    <span>{item.label}</span>

                    {isActive && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>

        {/* Cyber Arena */}
        <div className="my-5 border-t border-white/10 pt-5">
          <div className="mb-3 flex items-center gap-2 px-3">
            <Shield
              size={13}
              className="text-purple-400"
            />

            <p className="text-[8px] font-medium tracking-[0.2em] text-purple-300">
              CYBER ARENA CLUB
            </p>
          </div>

          <div className="space-y-1">
            {cyberNavigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.label}
                  to={item.path}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[9px] transition-all ${
                      isActive
                        ? 'border border-purple-400/20 bg-purple-400/10 text-purple-300 shadow-[0_0_25px_rgba(168,85,247,0.08)]'
                        : 'text-slate-500 hover:bg-white/[0.05] hover:text-white'
                    }`
                  }
                >
                  <Icon size={14} />

                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Bottom status */}
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />

          <span className="text-[9px] text-green-400">
            CORE ONLINE
          </span>
        </div>

        <p className="mt-2 text-[8px] text-slate-600">
          LIFEOS SYSTEM v1.0.0
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
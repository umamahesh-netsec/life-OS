import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import LifeOSShell from './layouts/LifeOSShell';
import CommandCenter from './pages/CommandCenter/CommandCenter';
import Tasks from './pages/Tasks/Tasks';
import Projects from './pages/Projects/Projects';
import Assignments from './pages/Assignments/Assignments';
import Schedule from './pages/Schedule/Schedule';
import Skills from './pages/Skills/Skills';
import Attendance from './pages/Attendance/Attendance';
import Analytics from './pages/Analytics/Analytics';
import Goals from './pages/Goals/Goals';

import CyberArenaAuth from './pages/CyberArena/CyberArenaAuth';
import CyberArena from './pages/CyberArena/CyberArena';

function AppRouter() {
  return (
    <BrowserRouter>
      <LifeOSShell>
        <Routes>
          <Route
            path="/command-center"
            element={<CommandCenter />}
          />

          <Route path="/tasks" element={<Tasks />} />

          <Route path="/projects" element={<Projects />} />

          <Route
            path="/assignments"
            element={<Assignments />}
          />

          <Route
            path="/schedule"
            element={<Schedule />}
          />

          <Route path="/skills" element={<Skills />} />

          <Route
            path="/attendance"
            element={<Attendance />}
          />

          <Route
            path="/analytics"
            element={<Analytics />}
          />

          <Route path="/goals" element={<Goals />} />

          {/* Cyber Arena */}
          <Route
            path="/cyber-arena/auth"
            element={
              <CyberArenaAuth
                onAuthenticated={() => {
                  window.location.href =
                    '/cyber-arena';
                }}
              />
            }
          />

          <Route
            path="/cyber-arena"
            element={
              <CyberArena
                onLogout={() => {
                  window.location.href =
                    '/cyber-arena/auth';
                }}
              />
            }
          />

          <Route
            path="*"
            element={
              <Navigate
                to="/command-center"
                replace
              />
            }
          />
        </Routes>
      </LifeOSShell>
    </BrowserRouter>
  );
}

export default AppRouter;
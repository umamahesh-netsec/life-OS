import { useEffect, useState } from 'react';

import LifeOSLogin from './LifeOSLogin';
import AppRouter from './AppRouter';
import { getCurrentUser } from './auth/authApi';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    async function checkSession() {
      try {
        const user = await getCurrentUser();

        if (user) {
          setAuthenticated(true);
        }
      } catch (error) {
        console.error(
          'Session check failed:',
          error,
        );
      } finally {
        setCheckingSession(false);
      }
    }

    checkSession();
  }, []);

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#050b14] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-semibold">
            LifeOS
          </div>

          <div className="mt-2 text-sm text-white/50">
            Checking secure session...
          </div>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <LifeOSLogin
        onAuthenticated={() =>
          setAuthenticated(true)
        }
      />
    );
  }

  return <AppRouter />;
}

export default App;

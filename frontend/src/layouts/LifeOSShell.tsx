import {
  useEffect,
  useState,
  type ReactNode,
} from 'react';

import Sidebar from '../components/navigation/Sidebar';

function LifeOSShell({
  children,
}: {
  children: ReactNode;
}) {
  const [immersiveMode, setImmersiveMode] =
    useState(false);

  useEffect(() => {
    const handleImmersiveChange = (
      event: Event,
    ) => {
      const customEvent =
        event as CustomEvent<{
          enabled: boolean;
        }>;

      setImmersiveMode(
        customEvent.detail.enabled,
      );
    };

    window.addEventListener(
      'lifeos:immersive',
      handleImmersiveChange,
    );

    return () => {
      window.removeEventListener(
        'lifeos:immersive',
        handleImmersiveChange,
      );
    };
  }, []);

  return (
    <div
      className={
        immersiveMode
          ? 'min-h-screen w-full overflow-hidden bg-black text-white'
          : 'min-h-screen w-full overflow-x-hidden bg-[#05070d] text-white'
      }
    >
      <Sidebar
        immersiveMode={immersiveMode}
      />

      <div
        className={
          immersiveMode
            ? 'min-h-screen w-full'
            : 'min-h-screen w-full pl-[252px]'
        }
      >
        <div className="w-full min-w-0">
          {children}
        </div>
      </div>
    </div>
  );
}

export default LifeOSShell;
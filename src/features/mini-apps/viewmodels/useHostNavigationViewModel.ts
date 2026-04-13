import {useCallback, useState} from 'react';

export const useHostNavigationViewModel = () => {
  const [currentAppId, setCurrentAppId] = useState<string | null>(null);

  const openMiniApp = useCallback((appId: string) => {
    setCurrentAppId(appId);
  }, []);

  const closeMiniApp = useCallback(() => {
    setCurrentAppId(null);
  }, []);

  return {
    currentAppId,
    hasSelectedApp: currentAppId !== null,
    openMiniApp,
    closeMiniApp,
  };
};


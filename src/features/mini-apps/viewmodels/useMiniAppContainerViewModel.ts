import {useCallback, useEffect, useState} from "react";
import type React from "react";
import type {MiniAppHostBridgeProps, MiniAppId} from "../models/miniApp.model";
import {getMiniAppConfig, getMiniAppRemoteId} from "../services/miniAppRuntime.service";
import {getMiniAppVersion} from "../services/miniAppVersion.service";
import {loadMiniAppComponent} from "../services/miniAppLoad.service";
import {resolveMiniAppLoadErrorMessage} from "../services/miniAppError.service";

interface UseMiniAppContainerViewModelParams {
  appId: string;
}

interface UseMiniAppContainerViewModelResult {
  appConfig: ReturnType<typeof getMiniAppConfig>;
  hasLoader: boolean;
  isLoading: boolean;
  renderKey: string;
  error: string | null;
  LoadedMiniApp: React.ComponentType<MiniAppHostBridgeProps> | null;
  retryLoad: () => void;
  handleMiniAppError: (error: Error) => void;
}

export const useMiniAppContainerViewModel = ({
  appId,
}: UseMiniAppContainerViewModelParams): UseMiniAppContainerViewModelResult => {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [LoadedMiniApp, setLoadedMiniApp] =
    useState<React.ComponentType<MiniAppHostBridgeProps> | null>(null);
  const [retryToken, setRetryToken] = useState(0);
  const [currentVersion, setCurrentVersion] = useState(getMiniAppVersion(appId as MiniAppId));
  const appConfig = getMiniAppConfig(appId);
  const remoteId = getMiniAppRemoteId(appId);
  const hasLoader = Boolean(remoteId);

  useEffect(() => {
    if (!appConfig || !remoteId) {
      return;
    }

    let isMounted = true;

    const load = async () => {
      setError(null);
      setIsLoading(true);
      setLoadedMiniApp(null);

      try {
        const {Component, version} = await loadMiniAppComponent(
          appId as MiniAppId,
          retryToken,
        );
        if (isMounted) {
          setCurrentVersion(version);
          setLoadedMiniApp(() => Component);
        }
      } catch (loadError) {
        console.error(`Failed to load ${appConfig.name}:`, loadError);
        if (isMounted) {
          setError(resolveMiniAppLoadErrorMessage(loadError, appConfig.title));
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    load();

    return () => {
      isMounted = false;
    };
  }, [appId, appConfig, remoteId, retryToken]);

  const retryLoad = useCallback(() => {
    setIsLoading(!isLoading);
    setError(null);
    setRetryToken((prev) => prev + 1);
  }, []);

  const handleMiniAppError = useCallback((runtimeError: Error) => {
    setError(runtimeError.message || "An error occurred");
    setIsLoading(false);
  }, []);

  return {
    appConfig,
    hasLoader,
    isLoading,
    renderKey: `${appId}:${currentVersion}:${retryToken}`,
    error,
    LoadedMiniApp,
    retryLoad,
    handleMiniAppError,
  };
};

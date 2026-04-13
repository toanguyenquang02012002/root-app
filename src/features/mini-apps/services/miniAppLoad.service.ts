import type React from "react";
import type {MiniAppHostBridgeProps, MiniAppId} from "../models/miniApp.model";
import {loadMiniAppRemote} from "./miniAppRuntime.service";
import {resolveMiniAppVersion} from "./miniAppVersion.service";

export interface LoadMiniAppResult {
  Component: React.ComponentType<MiniAppHostBridgeProps>;
  version: string;
}

export const loadMiniAppComponent = async (
  appId: MiniAppId,
  retryToken = 0,
): Promise<LoadMiniAppResult> => {
  const version = await resolveMiniAppVersion(appId, retryToken > 0);
  const remoteModule = await loadMiniAppRemote(appId, version, retryToken);

  return {
    Component: remoteModule.default,
    version,
  };
};

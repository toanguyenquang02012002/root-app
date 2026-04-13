import {ScriptManager} from "@callstack/repack/client";
import {loadRemote, registerRemotes} from "@module-federation/runtime";
import {Platform} from "react-native";
import {
  DEFAULT_MINI_APP_VERSION,
  getMiniAppById,
  getMiniAppUrl,
} from "../../../config/mini-apps.config";
import type {MiniAppConfig, MiniAppId, RemoteAppModule} from "../models/miniApp.model";

const MINI_APP_REMOTE_IDS: Record<MiniAppId, string> = {
  "remote-app": "RemoteApp/App",
  "shopping-app": "ShoppingApp/App",
  "calendar-app": "CalendarApp/App",
};

export const getMiniAppConfig = (appId: string): MiniAppConfig | undefined =>
  getMiniAppById(appId) as MiniAppConfig | undefined;

export const getMiniAppRemoteId = (appId: string): string | undefined =>
  MINI_APP_REMOTE_IDS[appId as MiniAppId];

export const loadMiniAppRemote = async (
  appId: string,
  version: string = DEFAULT_MINI_APP_VERSION,
  retryToken = 0,
): Promise<RemoteAppModule> => {
  const appConfig = getMiniAppConfig(appId);
  const remoteId = getMiniAppRemoteId(appId);

  if (!appConfig || !remoteId) {
    throw new Error(`Mini app "${appId}" is not configured`);
  }

  const platform = Platform.OS;
  const baseUrl = getMiniAppUrl(appConfig, false, version ?? DEFAULT_MINI_APP_VERSION);
  const cacheBustQuery = `v=${version}&r=${retryToken}`;
  const entry = `${baseUrl}/${platform}/${appConfig.containerName}.container.js.bundle?${cacheBustQuery}`;
  const resolverKey = `mini-app:${appConfig.name}`;
  const isSingleBundle = Boolean(appConfig.singleBundle);
  const runtimeChunkGlobal = appConfig.runtimeChunkGlobal;
  const networkPolicy = {
    cache: false,
    retry: 2,
    retryDelay: 1000,
    timeout: 10000,
  };

  if (retryToken > 0) {
    await ScriptManager.shared.invalidateScripts([appConfig.name]);
    delete (globalThis as Record<string, unknown>)[appConfig.name];
    if (runtimeChunkGlobal) {
      delete (globalThis as Record<string, unknown>)[runtimeChunkGlobal];
    }
  }

  ScriptManager.shared.removeResolver(resolverKey);
  ScriptManager.shared.addResolver(
    async (scriptId, caller) => {
      if (scriptId === appConfig.name) {
        return {
          url: entry,
          ...networkPolicy,
        };
      }

      if (!isSingleBundle && caller === appConfig.name) {
        return {
          url: `${baseUrl}/${platform}/${scriptId}.chunk.bundle?${cacheBustQuery}`,
          ...networkPolicy,
        };
      }

      return undefined;
    },
    {key: resolverKey, priority: 100},
  );

  registerRemotes(
    [
      {
        name: appConfig.name,
        alias: appConfig.name,
        entry,
        entryGlobalName: appConfig.name,
        type: "global",
        shareScope: "default",
      },
    ],
    {force: true},
  );

  const remoteModule = await loadRemote<RemoteAppModule>(remoteId, {
    from: "runtime",
  });
  if (!remoteModule?.default) {
    throw new Error(`Failed to load ${remoteId} from ${entry}`);
  }

  return remoteModule;
};

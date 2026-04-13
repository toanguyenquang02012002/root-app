import { DEFAULT_MINI_APP_VERSION } from "../../../config/mini-apps.config";
import type {MiniAppId} from "../models/miniApp.model";

const MANIFEST_URL = "https://d1c71pae2m7f8d.cloudfront.net/mini-apps/manifest.json";

type MiniAppVersionMap = Record<MiniAppId, string>;

type ManifestResponse = {
  apps?: Partial<Record<MiniAppId, {version?: string}>>;
};

let cachedVersions: MiniAppVersionMap = {
  "remote-app": DEFAULT_MINI_APP_VERSION,
  "shopping-app": DEFAULT_MINI_APP_VERSION,
  "calendar-app": DEFAULT_MINI_APP_VERSION,
};
let hasFetchedManifest = false;

const resolveVersions = (manifest?: ManifestResponse): MiniAppVersionMap => ({
  "remote-app": manifest?.apps?.["remote-app"]?.version || DEFAULT_MINI_APP_VERSION,
  "shopping-app":
    manifest?.apps?.["shopping-app"]?.version || DEFAULT_MINI_APP_VERSION,
  "calendar-app":
    manifest?.apps?.["calendar-app"]?.version || DEFAULT_MINI_APP_VERSION,
});

export const refreshMiniAppVersions = async (
  force = false,
): Promise<MiniAppVersionMap> => {
  if (!force && hasFetchedManifest) {
    return cachedVersions;
  }

  const response = await fetch(`${MANIFEST_URL}?t=${Date.now()}`, {
    method: "GET",
    cache: "no-store",
    headers: {
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to load mini app manifest (${response.status})`);
  }

  const manifest = (await response.json()) as ManifestResponse;
  cachedVersions = resolveVersions(manifest);
  hasFetchedManifest = true;
  return cachedVersions;
};

export const getMiniAppVersion = (appId: MiniAppId): string =>
  cachedVersions[appId] || DEFAULT_MINI_APP_VERSION;

export const resolveMiniAppVersion = async (
  appId: MiniAppId,
  forceRefresh = false,
): Promise<string> => {
  await refreshMiniAppVersions(forceRefresh);
  return getMiniAppVersion(appId);
};

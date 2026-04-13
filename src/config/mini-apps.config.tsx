/**
 * Mini Apps Registry
 * Centralized configuration for all mini apps in the super app
 */

import { MiniAppConfig } from "@/features/mini-apps/models/miniApp.model";

/**
 * List of all mini apps
 * To add a new mini app:
 * 1. Add configuration here
 * 2. Create the mini app folder with proper structure
 * 3. Start the mini app dev server on the specified port
 */
export const MINI_APPS: MiniAppConfig[] = [
  {
    id: "remote-app",
    name: "RemoteApp",
    title: "Remote App",
    description: "Example mini app with UI components",
    icon: "📱",
    color: "#e91e63",
    port: 9001,
    containerName: "RemoteApp",
    exposes: ["./Button", "./Card", "./App"],
    singleBundle: true,
    runtimeChunkGlobal: "webpackChunkremote_app",
  },
  {
    id: "shopping-app",
    name: "ShoppingApp",
    title: "Shopping",
    description: "E-commerce mini app",
    icon: "🛒",
    color: "#4caf50",
    port: 9002,
    containerName: "ShoppingApp",
    exposes: ["./App"],
  },
  {
    id: "calendar-app",
    name: "CalendarApp",
    title: "Calendar",
    description: "Schedule & event management",
    icon: "📅",
    color: "#4361ee",
    port: 9003,
    containerName: "CalendarApp",
    exposes: ["./App"],
  },
];

/**
 * Base URL for mini-app bundles in production.
 * Expected CDN structure:
 *   {CDN_BASE_URL}/{app-id}/{version}/{platform}/...
 * Example:
 *   https://cdn.your-domain.com/mini-apps/remote-app/android/0.0.1/RemoteApp.container.js.bundle
 */
const CDN_BASE_URL = "https://d1c71pae2m7f8d.cloudfront.net/mini-apps";
export const DEFAULT_MINI_APP_VERSION = "0.0.1";

/**
 * Get mini app config by ID
 */
export const getMiniAppById = (id:string) => {
  return MINI_APPS.find((app) => app.id === id);
};

/**
 * Get mini app config by name
 */
export const getMiniAppByName = (name:string) => {
  return MINI_APPS.find((app) => app.name === name);
};

/**
 * Get base URL for mini app (dev or production)
 */
export const getMiniAppUrl = (
  app:MiniAppConfig,
  isDev = true,
  version = DEFAULT_MINI_APP_VERSION,
) => {
  if (isDev) return `http://localhost:${app.port}`;
  return `${CDN_BASE_URL}/${app.id}/${version}`;
};

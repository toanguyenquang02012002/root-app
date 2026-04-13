import type React from 'react';

export type MiniAppId = 'remote-app' | 'shopping-app' | 'calendar-app';

export interface MiniAppConfig {
  id: MiniAppId;
  name: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  port: number;
  containerName: string;
  exposes: string[];
  singleBundle?: boolean;
  runtimeChunkGlobal?: string;
}

export type MiniAppHostBridgeProps = {
  onLoadComplete?: () => void;
  onRequestUpdate?: () => void;
};

export type RemoteAppModule = {
  default: React.ComponentType<MiniAppHostBridgeProps>;
};

export const resolveMiniAppLoadErrorMessage = (
  loadError: unknown,
  appTitle: string,
): string => {
  const rawMessage =
    loadError instanceof Error ? loadError.message : "Failed to load mini app";

  if (rawMessage.includes("403")) {
    return `Cannot download ${appTitle} bundle (HTTP 403). Please check CDN path/version and try again.`;
  }

  return rawMessage;
};

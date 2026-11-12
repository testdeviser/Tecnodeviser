const hiddenNetworkErrors = new Set([
  "Failed to fetch",
  "Load failed",
  "Network request failed",
  "NetworkError when attempting to fetch resource.",
]);

export const isHiddenNetworkErrorMessage = (message: string) =>
  hiddenNetworkErrors.has(message.trim());

export const getDisplayErrorMessage = (error: unknown, fallback: string) => {
  const message = error instanceof Error ? error.message : fallback;
  return isHiddenNetworkErrorMessage(message) ? "" : message;
};

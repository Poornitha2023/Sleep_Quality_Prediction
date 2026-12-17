// Helper to load auth token on client-side only
export async function loadAuthTokenIfClient() {
  if (typeof window === 'undefined') {
    return null;
  }
  const { getAuthToken } = await import('./auth.client');
  return getAuthToken();
}

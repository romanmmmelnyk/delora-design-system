/**
 * Builds login URL for the model dashboard from env.
 * - Full URL in VITE_MANAGEMENT_SYSTEM_HOST → use as origin.
 * - Host only → VITE_MANAGEMENT_SYSTEM_SCHEME (default: https in prod, http in dev).
 */
export function buildManagementLoginUrl() {
  const host = import.meta.env.VITE_MANAGEMENT_SYSTEM_HOST;
  if (!host) {
    throw new Error('VITE_MANAGEMENT_SYSTEM_HOST is required');
  }
  const trimmed = host.replace(/\/$/, '');
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return `${trimmed}/login`;
  }
  const scheme =
    import.meta.env.VITE_MANAGEMENT_SYSTEM_SCHEME ||
    (import.meta.env.PROD ? 'https' : 'http');
  return `${scheme}://${trimmed}/login`;
}

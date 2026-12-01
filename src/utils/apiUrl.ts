/**
 * Builds a full URL for a server API route. On web the app and API share an
 * origin, so a relative path works. In a native build there is no origin to
 * resolve against, so EXPO_PUBLIC_API_BASE_URL (the deployed server's URL)
 * must be set at build time.
 */
export function apiUrl(path: string): string {
  const base = process.env.EXPO_PUBLIC_API_BASE_URL;
  return base ? `${base.replace(/\/$/, '')}${path}` : path;
}

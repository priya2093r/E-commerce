export function readCookie<T>(key: string, fallback: T): T {
  if (typeof document === "undefined") return fallback;

  const cookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${key}=`));

  if (!cookie) return fallback;

  try {
    return JSON.parse(decodeURIComponent(cookie.split("=").slice(1).join("="))) as T;
  } catch {
    return fallback;
  }
}

export function writeCookie<T>(key: string, value: T) {
  if (typeof document === "undefined") return;

  const expiry = 60 * 60 * 24 * 30;
  document.cookie = `${key}=${encodeURIComponent(JSON.stringify(value))}; path=/; max-age=${expiry}; SameSite=Lax`;
}

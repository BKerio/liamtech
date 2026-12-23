/**
 * Returns `value` if it is a same-site relative path, otherwise `fallback`.
 * Rejects protocol-relative URLs ("//evil.com") and the backslash variant ("/\evil.com"),
 * which browsers normalise to "//evil.com", plus any control characters.
 */
export function safeRedirectPath(value: unknown, fallback = "/accounts/"): string {
  if (typeof value !== "string" || !value.startsWith("/")) return fallback;
  if (value[1] === "/" || value[1] === "\\") return fallback;
  if (/[\u0000-\u001f\u007f]/.test(value)) return fallback;
  return value;
}

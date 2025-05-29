interface SecureCookieOptions {
  maxAge?: number;
  expires?: Date;
  domain?: string;
  path?: string;
  secure?: boolean;
  httpOnly?: boolean;
  sameSite?: "strict" | "lax" | "none";
}

/**
 * Create secure cookie for authentication token
 */
export function useSecureAuthCookie(name: string = "$auth") {
  const isProduction = process.env.NODE_ENV === "production";

  return useCookie(name, {
    default: () => null as string | null,
    secure: isProduction, // HTTPS only in production
    httpOnly: false, // Must be false for client-side access
    sameSite: "strict", // Prevent CSRF
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
  });
}

/**
 * Get token for API calls
 */
export function getAuthToken(): string | null {
  const accessToken = useSecureAuthCookie("$auth");
  return accessToken.value;
}

/**
 * Create secure cookie for general data
 */
export function useSecureCookie<T>(
  name: string,
  defaultValue: T,
  options: Partial<SecureCookieOptions> = {}
) {
  const isProduction = process.env.NODE_ENV === "production";

  return useCookie(name, {
    default: () => defaultValue,
    secure: options.secure ?? isProduction,
    httpOnly: options.httpOnly ?? false,
    sameSite: options.sameSite ?? "strict",
    maxAge: options.maxAge ?? 60 * 60 * 24, // 1 day as default
    path: options.path ?? "/",
    domain: options.domain,
    expires: options.expires,
  });
}

/**
 * Clear cookie securely
 */
export function clearSecureCookie(name: string) {
  const cookie = useCookie(name);
  cookie.value = null;

  // Clear cookie by setting expiration date in the past
  if (process.client) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; secure; samesite=strict`;
  }
}

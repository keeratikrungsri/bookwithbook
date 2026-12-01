const SESSION_COOKIE_NAME = "bwb_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

interface SessionPayload {
  sub: string;
  exp: number;
}

type AuthEnv = Env & {
  ADMIN_PASSWORD?: string;
  SESSION_SECRET?: string;
  CF_ACCESS_TEAM_DOMAIN?: string;
  CF_ACCESS_AUD?: string;
};

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array | null {
  try {
    const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (str.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

export async function constantTimeEqual(provided: string, expected: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const [providedHash, expectedHash] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(provided)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
  ]);
  return crypto.subtle.timingSafeEqual(providedHash, expectedHash);
}

async function signHmac(data: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return toBase64Url(new Uint8Array(sig));
}

export async function createAdminSessionToken(subject: string, secret: string): Promise<string> {
  const payload: SessionPayload = {
    sub: subject,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadB64 = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const sigB64 = await signHmac(payloadB64, secret);
  return `${payloadB64}.${sigB64}`;
}

export async function verifyAdminSessionToken(token: string, secret: string): Promise<SessionPayload | null> {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  const expectedSig = await signHmac(payloadB64, secret);
  const valid = await constantTimeEqual(sigB64, expectedSig);
  if (!valid) return null;

  const bytes = fromBase64Url(payloadB64);
  if (!bytes) return null;
  try {
    const payload = JSON.parse(new TextDecoder().decode(bytes)) as SessionPayload;
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function getCookieValue(cookieHeader: string | null | undefined, name: string): string | null {
  if (!cookieHeader) return null;
  const cookies = cookieHeader.split(";");
  for (const part of cookies) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

export function buildSessionCookie(token: string, isHttps: boolean): string {
  const attrs = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (isHttps) attrs.push("Secure");
  return attrs.join("; ");
}

export function buildClearSessionCookie(isHttps: boolean): string {
  const attrs = [
    `${SESSION_COOKIE_NAME}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0",
  ];
  if (isHttps) attrs.push("Secure");
  return attrs.join("; ");
}

async function verifyCloudflareAccessJwt(request: Request, teamDomain: string, aud: string): Promise<string | null> {
  const jwt = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!jwt) return null;
  try {
    const parts = jwt.split(".");
    if (parts.length !== 3) return null;
    const header = JSON.parse(new TextDecoder().decode(fromBase64Url(parts[0]) || new Uint8Array())) as { kid?: string; alg?: string };
    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(parts[1]) || new Uint8Array())) as {
      aud?: string[];
      exp?: number;
      email?: string;
    };
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) return null;
    if (!Array.isArray(payload.aud) || !payload.aud.includes(aud)) return null;

    const certsUrl = `${teamDomain.replace(/\/$/, "")}/cdn-cgi/access/certs`;
    const res = await fetch(certsUrl);
    if (!res.ok) return null;
    const jwks = (await res.json()) as { keys?: Array<JsonWebKey & { kid?: string }> };
    const jwk = (jwks.keys || []).find((k) => k.kid === header.kid);
    if (!jwk) return null;

    const cryptoKey = await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"],
    );
    const sigBytes = fromBase64Url(parts[2]);
    if (!sigBytes) return null;
    const signedData = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
    const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", cryptoKey, sigBytes, signedData);
    return ok ? (payload.email || "cf-access-user") : null;
  } catch {
    return null;
  }
}

export async function authenticateAdminRequest(
  request: Request,
  rawEnv: Env,
): Promise<{ authenticated: boolean; method: "cf-access" | "session" | null; user: string | null }> {
  const env = rawEnv as AuthEnv;

  if (env.CF_ACCESS_TEAM_DOMAIN && env.CF_ACCESS_AUD) {
    const accessUser = await verifyCloudflareAccessJwt(request, env.CF_ACCESS_TEAM_DOMAIN, env.CF_ACCESS_AUD);
    if (accessUser) {
      return { authenticated: true, method: "cf-access", user: accessUser };
    }
  }

  if (env.SESSION_SECRET) {
    const token = getCookieValue(request.headers.get("Cookie"), SESSION_COOKIE_NAME);
    if (token) {
      const payload = await verifyAdminSessionToken(token, env.SESSION_SECRET);
      if (payload) {
        return { authenticated: true, method: "session", user: payload.sub };
      }
    }
  }

  return { authenticated: false, method: null, user: null };
}

export function getAuthSecrets(rawEnv: Env): { adminPassword?: string; sessionSecret?: string } {
  const env = rawEnv as AuthEnv;
  return {
    adminPassword: env.ADMIN_PASSWORD,
    sessionSecret: env.SESSION_SECRET,
  };
}

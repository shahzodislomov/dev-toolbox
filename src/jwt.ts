import { ToolboxError } from "./errors.js";

export interface DecodedJwt {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  signaturePresent: boolean;
  verified: false;
  warning: string;
}

export const JWT_NO_VERIFICATION_WARNING =
  "UNVERIFIED: Signature was not verified. Never trust unverified JWT claims for authentication or authorization.";

function decodeBase64UrlJson(segment: string, label: string): Record<string, unknown> {
  if (!/^[A-Za-z0-9_-]+$/.test(segment)) {
    throw new ToolboxError(`JWT ${label} is not valid base64url.`, "INVALID_JWT");
  }

  const normalized = segment.replace(/-/g, "+").replace(/_/g, "/");
  const padLength = (4 - (normalized.length % 4)) % 4;
  if (padLength === 3) {
    throw new ToolboxError(`JWT ${label} has invalid base64url length.`, "INVALID_JWT");
  }

  const padded = normalized + "=".repeat(padLength);
  const bytes = Buffer.from(padded, "base64");
  const reencoded = bytes.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  if (reencoded !== segment) {
    throw new ToolboxError(`JWT ${label} is not canonical base64url.`, "INVALID_JWT");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(bytes.toString("utf8"));
  } catch {
    throw new ToolboxError(`JWT ${label} is not valid JSON.`, "INVALID_JWT");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new ToolboxError(`JWT ${label} must decode to a JSON object.`, "INVALID_JWT");
  }
  return parsed as Record<string, unknown>;
}

export function decodeJwt(token: string): DecodedJwt {
  const trimmed = token.trim().replace(/^Bearer\s+/i, "");
  const parts = trimmed.split(".");
  if (parts.length !== 3 || !parts[0] || !parts[1]) {
    throw new ToolboxError("JWT must have three dot-separated segments.", "INVALID_JWT");
  }

  const header = decodeBase64UrlJson(parts[0], "header");
  const payload = decodeBase64UrlJson(parts[1], "payload");

  return {
    header,
    payload,
    signaturePresent: (parts[2] ?? "").length > 0,
    verified: false,
    warning: JWT_NO_VERIFICATION_WARNING,
  };
}

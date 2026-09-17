import { ToolboxError } from "./errors.js";

export function encodeBase64(input: string): string {
  return Buffer.from(input, "utf8").toString("base64");
}

export function decodeBase64(input: string): string {
  const normalized = input.trim();
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(normalized)) {
    throw new ToolboxError("Input is not valid canonical Base64.", "INVALID_BASE64");
  }

  const bytes = Buffer.from(normalized, "base64");
  if (bytes.toString("base64") !== normalized) {
    throw new ToolboxError("Input is not valid canonical Base64.", "INVALID_BASE64");
  }
  return bytes.toString("utf8");
}

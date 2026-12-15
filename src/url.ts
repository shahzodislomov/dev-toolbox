import { ToolboxError } from "./errors.js";

export function encodeUrlComponent(input: string): string {
  return encodeURIComponent(input);
}

export function decodeUrlComponent(input: string): string {
  if (/%(?![0-9A-Fa-f]{2})/.test(input)) {
    throw new ToolboxError("Input contains malformed percent-encoding.", "INVALID_URL_ENCODING");
  }
  try {
    return decodeURIComponent(input);
  } catch {
    throw new ToolboxError("Input is not valid UTF-8 percent-encoded text.", "INVALID_URL_ENCODING");
  }
}

import { ToolboxError } from "./errors.js";

export interface FormatJsonOptions { indent?: number }

export function formatJson(input: string, options: FormatJsonOptions = {}): string {
  const indent = options.indent ?? 2;
  if (!Number.isInteger(indent) || indent < 0 || indent > 8) {
    throw new ToolboxError("JSON indentation must be an integer from 0 to 8.", "INVALID_INDENT");
  }

  try {
    return JSON.stringify(JSON.parse(input) as unknown, null, indent);
  } catch (error) {
    const detail = error instanceof SyntaxError ? error.message : "Unknown parsing error";
    throw new ToolboxError(`Invalid JSON: ${detail}`, "INVALID_JSON");
  }
}

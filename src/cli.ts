#!/usr/bin/env node
import { decodeBase64, encodeBase64, formatJson, ToolboxError } from "./index.js";

const [command, input] = process.argv.slice(2);

function usage(): never {
  console.error("Usage: dev-toolbox <json|base64-encode|base64-decode> <input>");
  process.exit(2);
}

if (!command || input === undefined) usage();

try {
  switch (command) {
    case "json": console.log(formatJson(input)); break;
    case "base64-encode": console.log(encodeBase64(input)); break;
    case "base64-decode": console.log(decodeBase64(input)); break;
    default: usage();
  }
} catch (error) {
  const message = error instanceof ToolboxError ? `${error.code}: ${error.message}` : "Unexpected error";
  console.error(message);
  process.exit(1);
}

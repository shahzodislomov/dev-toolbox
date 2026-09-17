import { describe, expect, it } from "vitest";
import { formatJson, ToolboxError } from "../src/index.js";

describe("formatJson", () => {
  it("formats valid JSON deterministically", () => {
    expect(formatJson('{"name":"toolbox","ready":true}')).toBe('{\n  "name": "toolbox",\n  "ready": true\n}');
  });

  it("returns a typed error for invalid JSON", () => {
    expect(() => formatJson("{broken}")).toThrowError(ToolboxError);
    try { formatJson("{broken}"); } catch (error) {
      expect((error as ToolboxError).code).toBe("INVALID_JSON");
    }
  });
});

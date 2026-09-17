import { describe, expect, it } from "vitest";
import { decodeBase64, encodeBase64, ToolboxError } from "../src/index.js";

describe("Base64 utilities", () => {
  it("round-trips Unicode text", () => {
    const encoded = encodeBase64("Salom, dunyo 👋");
    expect(decodeBase64(encoded)).toBe("Salom, dunyo 👋");
  });

  it("rejects malformed input instead of silently decoding it", () => {
    expect(() => decodeBase64("not base64!" )).toThrowError(ToolboxError);
  });
});

import { describe, expect, it } from "vitest";
import { parseBase64DataUrl } from "../data-url";

const b64 = (text: string) => btoa(text);

describe("parseBase64DataUrl", () => {
  it("parses a valid base64 data URL into bytes and type", () => {
    const parsed = parseBase64DataUrl(
      `data:image/png;base64,${b64("PNGDATA")}`,
    );
    expect(parsed?.mimeType).toBe("image/png");
    expect(Array.from(parsed!.bytes)).toEqual(
      Array.from("PNGDATA", (c) => c.charCodeAt(0)),
    );
  });

  it("accepts parameters such as a filename or charset", () => {
    const parsed = parseBase64DataUrl(
      `data:application/pdf;name=a.pdf;base64,${b64("x")}`,
    );
    expect(parsed?.mimeType).toBe("application/pdf");
  });

  it("falls back to octet-stream when no type is declared", () => {
    expect(parseBase64DataUrl(`data:;base64,${b64("x")}`)?.mimeType).toBe(
      "application/octet-stream",
    );
  });

  it.each([
    "text/html",
    "image/svg+xml",
    "application/xhtml+xml",
    "text/xml",
    "application/javascript",
  ])("downloads active type %s as plain bytes", (type) => {
    expect(
      parseBase64DataUrl(`data:${type};base64,${b64("<x>")}`)?.mimeType,
    ).toBe("application/octet-stream");
  });

  it.each([
    "javascript:alert(1)",
    "JaVaScRiPt:alert(document.cookie)",
    "vbscript:msgbox(1)",
    "https://example.com/file.pdf",
    "file:///etc/passwd",
    "just some typed text",
    "",
    "data:text/html,<script>alert(1)</script>",
    "data:image/png;base64",
    "data:image/png;base64,***not base64***",
    "data:image/png;charset=utf-8,plain",
  ])("rejects %j", (value) => {
    expect(parseBase64DataUrl(value)).toBeNull();
  });

  it("rejects a header that smuggles a script scheme", () => {
    expect(
      parseBase64DataUrl(`javascript:alert(1);base64,${b64("x")}`),
    ).toBeNull();
  });
});

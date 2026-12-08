import {
  hasDangerousScheme,
  hasEventHandler,
  neutralizeText,
  stripTags,
} from "../text-sanitizer";
import { sanitizeHtml, sanitizeStringArray } from "../sanitization";

const payloads = [
  "<scr<script>ipt>alert(1)</scr</script>ipt>",
  "<<b>script>alert(1)<</b>/script>",
  "<<script>script>alert(1)</script>",
  "<script>alert(1)</script >",
  "<script>alert(1)</script\t\n bar>",
  "<SCRIPT SRC=//evil.example></SCRIPT>",
  "<img src=x onerror=alert(1)>",
  "<svg/onload=alert(1)>",
  "<!--<script>alert(1)</script>-->",
  '<a href="javascript:alert(1)">x</a>',
];

describe("stripTags", () => {
  it.each(payloads)("never leaves an angle bracket behind: %s", (payload) => {
    const out = stripTags(payload);
    expect(out).not.toMatch(/[<>]/);
  });

  it("removes script and style elements together with their content", () => {
    expect(stripTags("Hi<script>alert(1)</script>there")).toBe("Hithere");
    expect(stripTags("a<style>body{display:none}</style>b")).toBe("ab");
    expect(stripTags("a<SCRIPT>x</SCRIPT >b")).toBe("ab");
  });

  it("drops an unterminated script element and everything after it", () => {
    expect(stripTags("safe<script>alert(1)")).toBe("safe");
  });

  it("keeps ordinary text, digits and punctuation", () => {
    expect(stripTags("Hello, World! 5 + 5 = 10")).toBe(
      "Hello, World! 5 + 5 = 10",
    );
    expect(stripTags("naïve café — résumé")).toBe("naïve café — résumé");
  });

  it("removes a lone angle bracket that could join a later tag", () => {
    expect(stripTags("5 < 10")).toBe("5  10");
    expect(stripTags("<<b>script>")).not.toMatch(/[<>]/);
  });

  it("is linear on long inputs", () => {
    const hostile = "<".repeat(50000) + "a".repeat(50000);
    const start = Date.now();
    stripTags(hostile);
    expect(Date.now() - start).toBeLessThan(1000);
  });
});

describe("hasDangerousScheme", () => {
  it.each([
    "javascript:alert(1)",
    "JaVaScRiPt:alert(1)",
    "vbscript:msgbox(1)",
    "data:text/html,<b>x</b>",
    "file:///etc/passwd",
    "java\tscript:alert(1)",
    "java\nscript:alert(1)",
    "j a v a s c r i p t :alert(1)",
  ])("detects %j", (value) => {
    expect(hasDangerousScheme(value)).toBe(true);
  });

  it.each([
    "Metadata: foo",
    "Profile: bar",
    "Note: call back",
    "https://example.com",
  ])("does not flag %j", (value) => {
    expect(hasDangerousScheme(value)).toBe(false);
  });
});

describe("hasEventHandler", () => {
  it("detects inline handlers but not ordinary words", () => {
    expect(hasEventHandler('x" onmouseover="alert(1)')).toBe(true);
    expect(hasEventHandler("onerror = alert(1)")).toBe(true);
    expect(hasEventHandler("location = home")).toBe(false);
    expect(hasEventHandler("a = b")).toBe(false);
  });
});

describe("neutralizeText", () => {
  it.each(payloads)(
    "produces text with no markup, scheme or handler: %s",
    (payload) => {
      const out = neutralizeText(payload);
      expect(out).not.toMatch(/[<>]/);
      expect(hasDangerousScheme(out)).toBe(false);
      expect(hasEventHandler(out)).toBe(false);
    },
  );

  it("cannot be re-assembled by removing a nested scheme", () => {
    const out = neutralizeText("javajavascript:script:alert(1)");
    expect(hasDangerousScheme(out)).toBe(false);
    expect(out).not.toContain(":");
  });

  it("leaves text without a scheme or handler untouched", () => {
    expect(neutralizeText("Metadata: foo = bar")).toBe("Metadata: foo = bar");
  });
});

describe("sanitizeHtml", () => {
  it.each(payloads)("returns text with no tags: %s", (payload) => {
    expect(sanitizeHtml(payload)).not.toMatch(/[<>]/);
  });
});

describe("sanitizeStringArray", () => {
  it("neutralises script schemes, markup and handlers in every item", () => {
    const out = sanitizeStringArray([
      "<scr<script>ipt>alert(1)</scr</script>ipt>",
      "data:text/html;base64,PHNjcmlwdD4=",
      "vbscript:msgbox(1)",
      "x onclick=alert(1)",
      "plain tag",
    ]);
    for (const item of out) {
      expect(item).not.toMatch(/[<>]/);
      expect(hasDangerousScheme(item)).toBe(false);
      expect(hasEventHandler(item)).toBe(false);
    }
    expect(out).toContain("plain tag");
  });

  it("still trims, de-duplicates and limits", () => {
    expect(sanitizeStringArray([" a ", "a", "b"])).toEqual(["a", "b"]);
    expect(sanitizeStringArray(["abcdef"], 3)).toEqual(["abc"]);
    expect(sanitizeStringArray(["a", "b", "c"], 100, 2)).toEqual(["a", "b"]);
  });
});

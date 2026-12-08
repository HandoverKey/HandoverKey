/**
 * Text sanitizers that cannot be defeated by nesting or re-assembly.
 *
 * Regex "strip" calls such as `s.replace(/<[^>]*>/g, "")` run once, so input like
 * `<<b>script>` collapses into `<script>`. These helpers avoid that class of bug:
 *
 * - markup is removed by a scanner, never by a multi-character replace
 * - after scanning, every remaining angle bracket is removed, so no element can form
 * - dangerous URL schemes and inline event handlers are detected, then neutralised by
 *   removing a single character (":" or "="), which cannot re-assemble into a payload
 */

const TAG_START = /[a-z/!?]/i;
const TAG_NAME = /^<([a-z][a-z0-9]*)/i;
const RAW_TEXT_ELEMENTS = new Set(["script", "style"]);

const URL_SCHEME = /\b(?:javascript|vbscript|data|file)\s*:/i;
// Browsers ignore tabs, newlines and other whitespace inside a scheme name.
const SCRIPT_SCHEME_COMPACT = /(?:javascript|vbscript):/i;
const EVENT_HANDLER = /\bon[a-z]+\s*=/i;

/**
 * Remove tags, comments, declarations and the content of script/style elements.
 * Every remaining "<" or ">" is removed, so the result can never contain markup.
 */
export function stripTags(input: string): string {
  const lower = input.toLowerCase();
  const parts: string[] = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i]!;
    if (ch !== "<" || !TAG_START.test(input[i + 1] ?? "")) {
      parts.push(ch);
      i++;
      continue;
    }

    const name = TAG_NAME.exec(input.slice(i, i + 32))?.[1]?.toLowerCase();
    if (name && RAW_TEXT_ELEMENTS.has(name)) {
      // Drop the element together with its content, up to the closing tag.
      const close = lower.indexOf(`</${name}`, i + 1);
      if (close === -1) break;
      const end = input.indexOf(">", close);
      i = end === -1 ? input.length : end + 1;
      continue;
    }

    const end = input.indexOf(">", i + 1);
    i = end === -1 ? input.length : end + 1;
  }

  return parts.join("").replace(/[<>]/g, "");
}

/** True when the text contains a javascript:, vbscript:, data: or file: scheme. */
export function hasDangerousScheme(input: string): boolean {
  if (URL_SCHEME.test(input)) return true;
  // eslint-disable-next-line no-control-regex
  return SCRIPT_SCHEME_COMPACT.test(input.replace(/[\s\u0000-\u001f]/g, ""));
}

/** True when the text contains an inline event-handler assignment such as onerror=. */
export function hasEventHandler(input: string): boolean {
  return EVENT_HANDLER.test(input);
}

/**
 * Strip markup and neutralise script schemes and event handlers.
 * Removing ":" or "=" from text that contains a scheme or handler cannot rebuild one.
 */
export function neutralizeText(input: string): string {
  let text = stripTags(input.replace(/\0/g, ""));
  if (hasDangerousScheme(text)) text = text.replace(/:/g, "");
  if (hasEventHandler(text)) text = text.replace(/=/g, "");
  return text;
}

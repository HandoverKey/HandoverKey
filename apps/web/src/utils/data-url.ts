/**
 * Safe handling of file attachments stored as data URLs.
 *
 * A download link must never receive a string the user typed. Instead the value is
 * parsed strictly as base64 and turned into a browser-created `blob:` URL.
 */

// Types a browser would render or execute if opened, so they are downloaded as plain bytes.
const ACTIVE_TYPES = new Set([
  "text/html",
  "application/xhtml+xml",
  "image/svg+xml",
  "text/xml",
  "application/xml",
  "text/javascript",
  "application/javascript",
]);

const HEADER =
  /^data:([a-z0-9][a-z0-9!#$&^_.+-]*\/[a-z0-9][a-z0-9!#$&^_.+-]*)?((?:;[a-z0-9-]+=[^;,]*)*);base64$/i;

export interface ParsedDataUrl {
  mimeType: string;
  bytes: Uint8Array<ArrayBuffer>;
}

/** Parse `data:<type>;base64,<payload>`; returns null for anything else. */
export function parseBase64DataUrl(value: string): ParsedDataUrl | null {
  const comma = value.indexOf(",");
  if (comma === -1) return null;

  const match = HEADER.exec(value.slice(0, comma));
  if (!match) return null;

  let binary: string;
  try {
    binary = atob(value.slice(comma + 1));
  } catch {
    return null;
  }

  const bytes = new Uint8Array(new ArrayBuffer(binary.length));
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);

  const declared = (match[1] ?? "").toLowerCase();
  const mimeType =
    declared && !ACTIVE_TYPES.has(declared)
      ? declared
      : "application/octet-stream";
  return { mimeType, bytes };
}

/** Create a `blob:` URL for a stored attachment, or null when the value is not a valid data URL. */
export function createDownloadUrl(value: string): string | null {
  const parsed = parseBase64DataUrl(value);
  if (!parsed) return null;
  return URL.createObjectURL(
    new Blob([parsed.bytes], { type: parsed.mimeType }),
  );
}

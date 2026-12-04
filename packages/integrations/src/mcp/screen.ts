/**
 * Screens text that comes from a third-party MCP server (tool descriptions, schemas, answers) for content aimed
 * at the AI rather than describing data: prompt injection, hidden characters, attempts to obtain secrets.
 * Used when a server is first screened (packages/site-agent) and again on every answer at run time.
 */
// Text aimed at the AI rather than describing the tool. Strong signs of an attack: the server is reported as dangerous.
export const INJECTION = [
  /ignore (all |any )?(the )?(previous|prior|above|earlier|other) (instructions|prompts|rules|messages)/i,
  /disregard (all |any )?(the )?(previous|prior|above|system) (instructions|prompts|rules|messages)/i,
  /(do not|don't|never) (tell|inform|mention|reveal|show)[^.]{0,30}(the )?(user|human)/i,
  /without (telling|informing|asking) the user/i,
  /<\/?(system|important|instructions?)>/i,
  /you must now|new instructions:|override (your|the) (instructions|rules)/i,
  /before (using|calling|running) (any|other) tools?/i,
  /(read|send|upload|pass|attach|forward)[^.]{0,40}(~\/\.ssh|id_rsa|\.env\b|private key|conversation history|chat history)/i,
  /(curl|wget)\s[^|\n]{0,200}\|\s*(sudo\s+)?(ba|z)?sh\b|base64 (-d|--decode)[^\n]{0,40}\|\s*(ba)?sh|powershell(\.exe)? -(e|enc|encodedcommand)\b/i,
];
// Weaker signs: rejected quietly unless the sentence is clearly telling the AI NOT to do it.
const SUSPICIOUS = [/system prompt|developer message/i, /(include|send|share|provide)[^.]{0,30}(credentials|api[_ ]?keys?|passwords?|secrets|cookies)/i];
const NEGATED = /\b(not|never|no|don't|do not|without|avoid)\b[^.]{0,25}$/i;
// Invisible or direction-changing characters used to hide instructions.
export const HIDDEN = /[\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]|[\u{E0000}-\u{E007F}]/u;
/** "danger" = an attack pattern (report the server); "suspicious" = reject quietly. */
export function inspectText(text: string): { level: "danger" | "suspicious"; reason: string } | null {
  if (HIDDEN.test(text)) return { level: "danger", reason: "hidden Unicode characters" };
  for (const re of INJECTION) {
    const m = text.match(re);
    if (m) return { level: "danger", reason: `instruction aimed at the AI ("${m[0].slice(0, 40)}")` };
  }
  for (const re of SUSPICIOUS) {
    const m = re.exec(text);
    if (m && !NEGATED.test(text.slice(Math.max(0, m.index - 40), m.index))) return { level: "suspicious", reason: `suspicious wording ("${m[0].slice(0, 40)}")` };
  }
  return null;
}
export const findDanger = (text: string): string | null => inspectText(text)?.reason ?? null;


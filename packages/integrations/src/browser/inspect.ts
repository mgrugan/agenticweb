/**
 * Static inspection of permitted website elements. HTML is parsed as text (no script
 * execution) and only <form> elements explicitly annotated by the site owner with
 * `data-action` are considered. Output is untrusted metadata, validated downstream.
 */
export interface InspectedForm {
  action: string;
  description: string;
  pagePath: string;
  fields: Array<{ name: string; selector: string; type: string; required: boolean; example?: string }>;
  submitSelector: string | null;
  resultSelector: string | null;
  resultItemSelector: string | null;
}

function attr(tag: string, name: string): string | null {
  const m = new RegExp(`${name}\\s*=\\s*"([^"]*)"`, "i").exec(tag) ?? new RegExp(`${name}\\s*=\\s*'([^']*)'`, "i").exec(tag);
  return m ? m[1]! : null;
}

export function inspectForms(html: string, pagePath: string): InspectedForm[] {
  const forms: InspectedForm[] = [];
  const formRe = /<form\b([^>]*)>([\s\S]*?)<\/form>/gi;
  let m: RegExpExecArray | null;
  while ((m = formRe.exec(html))) {
    const openTag = m[1]!;
    const inner = m[2]!;
    const action = attr(openTag, "data-action");
    if (!action || !/^[a-z][a-z0-9_.]{2,100}$/.test(action)) continue;
    const formId = attr(openTag, "id");
    const fields: InspectedForm["fields"] = [];
    for (const im of inner.matchAll(/<(input|select)\b([^>]*)>/gi)) {
      const tag = im[2]!;
      const name = attr(tag, "name");
      const type = (attr(tag, "type") ?? "text").toLowerCase();
      if (!name || type === "submit" || type === "hidden" || type === "password") continue;
      const id = attr(tag, "id");
      fields.push({
        name,
        selector: id ? `#${id}` : `${formId ? `#${formId} ` : ""}[name="${name}"]`,
        type,
        required: /\brequired\b/i.test(tag),
        ...(attr(tag, "data-example") ? { example: attr(tag, "data-example")! } : {}),
      });
    }
    const submit = /<button\b([^>]*)>/i.exec(inner);
    const submitId = submit ? attr(submit[1]!, "id") : null;
    forms.push({
      action,
      description: attr(openTag, "data-description") ?? action,
      pagePath,
      fields,
      submitSelector: submitId ? `#${submitId}` : null,
      resultSelector: attr(openTag, "data-result"),
      resultItemSelector: attr(openTag, "data-result-item"),
    });
  }
  return forms;
}

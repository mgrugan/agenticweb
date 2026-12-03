"use client";

import { EXAMPLES, type Field, helpfulDescription, isDateField, isDateTimeField } from "./lib";

export function FieldInput({ field, value, onChange }: { field: Field; value: string; onChange: (v: string) => void }) {
  const s = field.schema;
  const label = (
    <span>
      {field.label}
      {field.required ? "" : <span className="c-muted"> (optional)</span>}
    </span>
  );
  if (s.type === "string" && s.enum?.length) {
    return (
      <label className="c-field">
        {label}
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">Choose…</option>
          {s.enum.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </label>
    );
  }
  if (s.type === "boolean") {
    return (
      <label className="c-check">
        <input type="checkbox" checked={value === "true"} onChange={(e) => onChange(e.target.checked ? "true" : "")} />
        {label}
      </label>
    );
  }
  const type = s.type === "number" || s.type === "integer" ? "number" : isDateTimeField(field) ? "datetime-local" : isDateField(field) ? "date" : "text";
  const help = helpfulDescription(field);
  const example = EXAMPLES[field.name];
  return (
    <label className="c-field">
      {label}
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={example ? `e.g. ${example}` : s.type === "array" ? "Separate with commas" : ""} />
      {help ? <small className="c-muted">{help}</small> : null}
    </label>
  );
}

"use client";

import type { FormField, FormValues } from "@/lib/schema-form";
import { Input, Textarea } from "./input";
import { Field } from "./label";
import { Select } from "./select";
import { Switch } from "./switch";

/** Renders form controls for fields generated from a SchemaLite input schema. */
export function SchemaFormFields({
  fields,
  values,
  errors,
  onChange,
  idPrefix = "f",
}: {
  fields: FormField[];
  values: FormValues;
  errors: Record<string, string>;
  onChange: (name: string, v: string | boolean) => void;
  idPrefix?: string;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {fields.map((f) => {
        const id = `${idPrefix}-${f.name}`;
        const v = values[f.name];
        const label = (
          <>
            <span className="font-mono">{f.name}</span>
            <span className="ml-1.5 font-mono text-[10px] text-subtle-foreground">{f.kind}</span>
          </>
        );
        return (
          <Field
            key={f.name}
            htmlFor={id}
            label={label}
            required={f.required}
            hint={f.description}
            error={errors[f.name] ?? null}
            className={f.kind === "json" ? "sm:col-span-2" : undefined}
          >
            {f.kind === "boolean" ? (
              <div className="flex h-8 items-center">
                <Switch id={id} checked={v === true} onCheckedChange={(c) => onChange(f.name, c)} />
              </div>
            ) : f.kind === "enum" ? (
              <Select id={id} value={typeof v === "string" ? v : ""} onValueChange={(x) => onChange(f.name, x)} options={f.options.map((o) => ({ value: o, label: o }))} />
            ) : f.kind === "json" ? (
              <Textarea
                id={id}
                value={typeof v === "string" ? v : ""}
                placeholder={f.placeholder}
                onChange={(e) => onChange(f.name, e.target.value)}
                aria-invalid={Boolean(errors[f.name])}
                className="min-h-20"
              />
            ) : (
              <Input
                id={id}
                type={f.kind === "string" ? "text" : "number"}
                step={f.kind === "integer" ? 1 : "any"}
                value={typeof v === "string" ? v : ""}
                placeholder={f.placeholder}
                onChange={(e) => onChange(f.name, e.target.value)}
                aria-invalid={Boolean(errors[f.name])}
                className="font-mono"
              />
            )}
          </Field>
        );
      })}
    </div>
  );
}

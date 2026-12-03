/**
 * Safe reference resolution and a tiny condition language. No eval, no Function, no prototype access.
 *
 * Grammar:
 *   expr    := or
 *   or      := and ("||" and)*
 *   and     := unary ("&&" unary)*
 *   unary   := "!" unary | cmp
 *   cmp     := term (("=="|"!="|">="|"<="|">"|"<") term)?
 *   term    := literal | path | func "(" args ")" | "(" expr ")"
 *   func    := exists | len | contains | lower
 */

export type Context = Record<string, unknown>;

const FORBIDDEN_SEGMENTS = new Set(["__proto__", "prototype", "constructor"]);

export class ExpressionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ExpressionError";
  }
}

export function parsePath(path: string): Array<string | number> {
  const clean = path.startsWith("$") ? path.slice(1) : path;
  if (!clean) throw new ExpressionError("empty path");
  const segments: Array<string | number> = [];
  const re = /([A-Za-z_][A-Za-z0-9_-]*)|\[(\d+)\]|\.(?=[A-Za-z_\[])/gy;
  let m: RegExpExecArray | null;
  let consumed = 0;
  while ((m = re.exec(clean))) {
    consumed = re.lastIndex;
    if (m[1] !== undefined) {
      if (FORBIDDEN_SEGMENTS.has(m[1])) throw new ExpressionError(`forbidden path segment ${m[1]}`);
      segments.push(m[1]);
    } else if (m[2] !== undefined) segments.push(Number(m[2]));
  }
  if (consumed !== clean.length) throw new ExpressionError(`invalid path: ${path}`);
  return segments;
}

export function getPath(ctx: Context, path: string): unknown {
  let cur: unknown = ctx;
  for (const seg of parsePath(path)) {
    if (cur === null || cur === undefined) return undefined;
    if (typeof seg === "number") {
      if (!Array.isArray(cur)) return undefined;
      cur = cur[seg];
    } else {
      if (typeof cur !== "object" || !Object.prototype.hasOwnProperty.call(cur, seg)) return undefined;
      cur = (cur as Record<string, unknown>)[seg];
    }
  }
  return cur;
}

/** Resolve "$ref" strings (recursively within objects/arrays). Strings may embed refs as "{{$input.x}}". */
export function resolveValue(value: unknown, ctx: Context): unknown {
  if (typeof value === "string") {
    if (/^\$[A-Za-z_]/.test(value) && !value.includes("{{")) return getPath(ctx, value);
    if (value.includes("{{")) {
      return value.replace(/\{\{\s*(\$[A-Za-z0-9_.\[\]-]+)\s*\}\}/g, (_, ref: string) => {
        const v = getPath(ctx, ref);
        return v === undefined || v === null ? "" : String(v);
      });
    }
    return value;
  }
  if (Array.isArray(value)) return value.map((v) => resolveValue(v, ctx));
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = resolveValue(v, ctx);
    return out;
  }
  return value;
}

/** Collect all "$ref" roots used in a value (for static analysis). */
export function collectRefs(value: unknown, acc: string[] = []): string[] {
  if (typeof value === "string") {
    if (/^\$[A-Za-z_]/.test(value) && !value.includes("{{")) acc.push(value);
    for (const m of value.matchAll(/\{\{\s*(\$[A-Za-z0-9_.\[\]-]+)\s*\}\}/g)) acc.push(m[1]!);
  } else if (Array.isArray(value)) value.forEach((v) => collectRefs(v, acc));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => collectRefs(v, acc));
  return acc;
}

/* ------------------------------------------------------------------ lexer */

type Tok =
  | { t: "num"; v: number }
  | { t: "str"; v: string }
  | { t: "kw"; v: "true" | "false" | "null" }
  | { t: "path"; v: string }
  | { t: "fn"; v: string }
  | { t: "op"; v: string }
  | { t: "lp" }
  | { t: "rp" }
  | { t: "comma" };

const FUNCS = new Set(["exists", "len", "contains", "lower"]);

function lex(src: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i]!;
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (c === "(") { out.push({ t: "lp" }); i++; continue; }
    if (c === ")") { out.push({ t: "rp" }); i++; continue; }
    if (c === ",") { out.push({ t: "comma" }); i++; continue; }
    const two = src.slice(i, i + 2);
    if (["==", "!=", ">=", "<=", "&&", "||"].includes(two)) {
      out.push({ t: "op", v: two });
      i += 2;
      continue;
    }
    if (c === ">" || c === "<" || c === "!") {
      out.push({ t: "op", v: c });
      i++;
      continue;
    }
    if (c === "'" || c === '"') {
      let j = i + 1;
      let s = "";
      while (j < src.length && src[j] !== c) {
        if (src[j] === "\\" && j + 1 < src.length) j++;
        s += src[j];
        j++;
      }
      if (j >= src.length) throw new ExpressionError("unterminated string");
      out.push({ t: "str", v: s });
      i = j + 1;
      continue;
    }
    const num = /^-?\d+(\.\d+)?/.exec(src.slice(i));
    if (num && (out.length === 0 || out[out.length - 1]!.t === "op" || out[out.length - 1]!.t === "lp" || out[out.length - 1]!.t === "comma")) {
      out.push({ t: "num", v: Number(num[0]) });
      i += num[0].length;
      continue;
    }
    const word = /^\$?[A-Za-z_][A-Za-z0-9_\-.\[\]]*/.exec(src.slice(i));
    if (word) {
      const w = word[0];
      i += w.length;
      if (w === "true" || w === "false" || w === "null") out.push({ t: "kw", v: w });
      else if (FUNCS.has(w) && src.slice(i).trimStart().startsWith("(")) out.push({ t: "fn", v: w });
      else {
        parsePath(w); // validates
        out.push({ t: "path", v: w });
      }
      continue;
    }
    throw new ExpressionError(`unexpected character '${c}' at ${i}`);
  }
  return out;
}

/* ----------------------------------------------------------------- parser */

export type Ast =
  | { k: "lit"; v: unknown }
  | { k: "path"; v: string }
  | { k: "not"; e: Ast }
  | { k: "bin"; op: string; l: Ast; r: Ast }
  | { k: "fn"; name: string; args: Ast[] };

export function parseCondition(src: string): Ast {
  if (src.length > 500) throw new ExpressionError("condition too long");
  const toks = lex(src);
  let p = 0;
  const peek = () => toks[p];
  const next = () => toks[p++];
  const expectOp = (v: string) => {
    const t = peek();
    return t && t.t === "op" && t.v === v;
  };
  let depth = 0;
  function or(): Ast {
    let l = and();
    while (expectOp("||")) {
      next();
      l = { k: "bin", op: "||", l, r: and() };
    }
    return l;
  }
  function and(): Ast {
    let l = unary();
    while (expectOp("&&")) {
      next();
      l = { k: "bin", op: "&&", l, r: unary() };
    }
    return l;
  }
  function unary(): Ast {
    if (expectOp("!")) {
      next();
      return { k: "not", e: unary() };
    }
    return cmp();
  }
  function cmp(): Ast {
    const l = term();
    const t = peek();
    if (t && t.t === "op" && ["==", "!=", ">=", "<=", ">", "<"].includes(t.v)) {
      next();
      return { k: "bin", op: t.v, l, r: term() };
    }
    return l;
  }
  function term(): Ast {
    const t = next();
    if (!t) throw new ExpressionError("unexpected end of condition");
    if (++depth > 64) throw new ExpressionError("condition too deeply nested");
    try {
      switch (t.t) {
        case "num":
        case "str":
          return { k: "lit", v: t.v };
        case "kw":
          return { k: "lit", v: t.v === "true" ? true : t.v === "false" ? false : null };
        case "path":
          return { k: "path", v: t.v };
        case "lp": {
          const e = or();
          if (next()?.t !== "rp") throw new ExpressionError("expected )");
          return e;
        }
        case "fn": {
          if (next()?.t !== "lp") throw new ExpressionError("expected ( after function");
          const args: Ast[] = [];
          if (peek()?.t !== "rp") {
            args.push(or());
            while (peek()?.t === "comma") {
              next();
              args.push(or());
            }
          }
          if (next()?.t !== "rp") throw new ExpressionError("expected ) after arguments");
          return { k: "fn", name: t.v, args };
        }
        default:
          throw new ExpressionError(`unexpected token ${t.t}`);
      }
    } finally {
      depth--;
    }
  }
  const ast = or();
  if (p !== toks.length) throw new ExpressionError("unexpected trailing tokens");
  return ast;
}

export function conditionPaths(ast: Ast, acc: string[] = []): string[] {
  switch (ast.k) {
    case "path":
      acc.push(ast.v);
      break;
    case "not":
      conditionPaths(ast.e, acc);
      break;
    case "bin":
      conditionPaths(ast.l, acc);
      conditionPaths(ast.r, acc);
      break;
    case "fn":
      ast.args.forEach((a) => conditionPaths(a, acc));
      break;
  }
  return acc;
}

function evalAst(ast: Ast, ctx: Context): unknown {
  switch (ast.k) {
    case "lit":
      return ast.v;
    case "path":
      return getPath(ctx, ast.v);
    case "not":
      return !truthy(evalAst(ast.e, ctx));
    case "fn": {
      const args = ast.args.map((a) => evalAst(a, ctx));
      switch (ast.name) {
        case "exists":
          return args[0] !== undefined && args[0] !== null;
        case "len":
          return Array.isArray(args[0]) || typeof args[0] === "string" ? (args[0] as { length: number }).length : 0;
        case "contains":
          if (Array.isArray(args[0])) return args[0].includes(args[1]);
          if (typeof args[0] === "string") return args[0].includes(String(args[1]));
          return false;
        case "lower":
          return typeof args[0] === "string" ? args[0].toLowerCase() : args[0];
        default:
          throw new ExpressionError(`unknown function ${ast.name}`);
      }
    }
    case "bin": {
      if (ast.op === "&&") return truthy(evalAst(ast.l, ctx)) && truthy(evalAst(ast.r, ctx));
      if (ast.op === "||") return truthy(evalAst(ast.l, ctx)) || truthy(evalAst(ast.r, ctx));
      const l = evalAst(ast.l, ctx);
      const r = evalAst(ast.r, ctx);
      switch (ast.op) {
        case "==":
          return l === r || (l == null && r == null);
        case "!=":
          return !(l === r || (l == null && r == null));
        case ">":
          return typeof l === typeof r && (l as number) > (r as number);
        case "<":
          return typeof l === typeof r && (l as number) < (r as number);
        case ">=":
          return typeof l === typeof r && (l as number) >= (r as number);
        case "<=":
          return typeof l === typeof r && (l as number) <= (r as number);
      }
      throw new ExpressionError(`unknown operator ${ast.op}`);
    }
  }
}

function truthy(v: unknown): boolean {
  return Boolean(v);
}

export function evaluateCondition(src: string, ctx: Context): boolean {
  return truthy(evalAst(parseCondition(src), ctx));
}

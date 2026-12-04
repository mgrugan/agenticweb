# KerfScript

Write, check and render parametric laser-cutting designs in KerfScript, as SVG or DXF.

Hosted MCP server `https://mcp.mylasertools.com/mcp`, listed in the official MCP registry as `com.mylasertools/kerfscript`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **kerfscript_docs** (`tools.kerfscript_kerfscript_docs.get`): Read KerfScript language and JavaScript integration documentation for building laser-cutting generators. Omit topic to list guides. Long guides are paginated with nextOffset.
- **kerfscript_examples** (`tools.kerfscript_kerfscript_examples.get`): Find working parametric laser-cutting examples by title, id or tags. Supply an id from the results to get its .kerf source.

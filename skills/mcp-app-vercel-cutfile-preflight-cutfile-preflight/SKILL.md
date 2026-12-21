# CutFile Preflight

Checks SVG cut files for Cricut Design Space and ZIP packages for Etsy digital downloads.

Hosted MCP server `https://cutfile-preflight.vercel.app/mcp`, listed in the official MCP registry as `app.vercel.cutfile-preflight/cutfile-preflight`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get cut-file and digital-download rules** (`tools.cutfile_preflight_get_cut_specs.get`): The rules this server checks, each with its source URL and the date it was last checked: Cricut Design Space SVG upload rules, Silhouette Studio file support by edition, and Etsy digital-listing file rules. Call with no target to list targets.

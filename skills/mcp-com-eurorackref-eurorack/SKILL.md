# com.eurorackref/eurorack

Eurorack module reference: typed jacks, controls, modes and specs, cited to manufacturer documents.

Hosted MCP server `https://eurorackref.com/mcp`, listed in the official MCP registry as `com.eurorackref/eurorack`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Eurorack Modules** (`tools.eurorack_search_modules.search`): Find Eurorack modules: by name, by a combination of filters, or resolve a whole list of names to ids at once. Filters compose with AND. Omit any filter to leave that dimension unrestricted. Results are sorted by module name; use limit/offset to page. Args: - names (string[]): resolve up to 100 module names to ids in one call — the way a user writes their rack ("Maths", "Plaits", "Pamela's New Workout", "Morph 4"). Use this instead of one search per name. Can't be combined with other filters; returns { resolutions, _meta } instead of { modules, total } (see below). - function_tag (string): what

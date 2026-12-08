# AANCER Builder

Read-only AANCER developer docs, schemas, examples and pack validation for building extensions.

Hosted MCP server `https://aancer.ai/mcp`, listed in the official MCP registry as `ai.aancer/builder`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List extension types** (`developer.builder_list_extension_types.get`): Lists every kind of AANCER extension you can build, with the pack item kinds, the schema name, the docs URL and the available examples.
- **Get JSON schema** (`developer.builder_get_schema.get`): Returns the JSON Schema (draft 2020-12) for a pack manifest or an item spec.
- **Get an example pack** (`developer.builder_get_example.get`): Returns a complete, working example pack for an extension type: manifest.json and every content file. Omit name to list the examples for that type.
- **Get reference material** (`developer.builder_get_reference.get`): Returns reference material beyond the per-type docs: the theme token-to-UI map, the WCAG contrast pairs, the English locale keys a locale pack may override (filter with query), and the connector framework TypeScript types (filter with query, e.g. createConnector or ConnectorAuth).
- **Search the developer docs** (`developer.builder_search_docs.search`): Finds sections in the AANCER developer docs that mention a word or phrase, e.g. an error message or a field name.

# ConsoleMouse profiles

Write and check ConsoleMouse profile files: format, validator, plain-language preview, import code.

Hosted MCP server `https://mcp.consolemouse.com/mcp`, listed in the official MCP registry as `com.consolemouse/profiles`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the ConsoleMouse profile format** (`developer.profiles_format_spec.get`): Returns the ConsoleMouse profile format (profile-v1 1.54.0): a quick reference for writing profiles and macros, one section of the specification (import_code: the CMP2 import code and the older CM1 share code), or the JSON Schema. Read-only; returns published documentation.
- **List ConsoleMouse example profiles** (`developer.profiles_format_examples.get`): Lists the published eight base profiles (six accessibility templates and two experimental GTA VI bases), example profiles and invalid examples with their expected validator message; with an id, returns that file. Read-only.

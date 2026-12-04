# fotosize

Passport, visa and ID photo sizes, head size and background rules from official sources.

Hosted MCP server `https://fotosize.com/mcp`, listed in the official MCP registry as `com.fotosize/fotosize`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List ID photo specs** (`tools.fotosize_list_photo_specs.get`): The passport, visa, ID card and other ID photo specs fotosize has checked against official sources, with an id for get_photo_spec. Filter by country code. can_make_here is false where the photo must be taken at the office or fotosize does not make it.

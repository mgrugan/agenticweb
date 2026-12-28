# FABNOD network

Taiwan's registered factories by process, city and permit, with the evidence for each reading.

Hosted MCP server `https://fabnod.com/mcp`, listed in the official MCP registry as `com.fabnod/network`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Manufacturing processes** (`tools.network_list_processes.get`): FABNOD’s catalogue of manufacturing processes, by family, with the id every other tool takes and how many registered factories in Taiwan show each one with evidence. Names in the requested language (en, zh, zh-hant, de, ja, ko, fr, es, it).
- **Companies on FABNOD** (`tools.network_find_companies.search`): Companies published on FABNOD that chose to be discoverable: verified domain, approved claims, and their own company agent (an MCP server) to ask capability and quality questions or to send an RFQ. The network is new: an empty list means none matched yet.

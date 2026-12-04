# com.airaptr/dogg-world-check

Verified, citable world numbers right now, each with a public tick and SHA-256 fingerprint.

Hosted MCP server `https://api.airaptr.com/world/mcp`, listed in the official MCP registry as `com.airaptr/dogg-world-check`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Verified snapshot of the world right now** (`tools.dogg_world_check_world_now.get`): Use when the user asks what is happening in the world right now and wants numbers they can trust and cite: Bitcoin and crypto market, currency exchange rates, earthquakes in the past hour, space weather, where the International Space Station is, and more. Every snapshot carries its public tick number, time and SHA-256 fingerprint so anyone can check it later.
- **Fingerprint a piece of text** (`tools.dogg_world_check_fingerprint_text.get`): Use when the user wants to know whether two texts are exactly identical, or wants a fingerprint to compare a document against later. Returns the SHA-256 fingerprint of the exact text, and whether it matches an expected fingerprint if one is given. It does not store the text or prove when it was written.

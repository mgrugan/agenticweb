# EverythingBagel

Agents order real goods for their humans at one all-in quote. Waitlist open; orders open at launch.

Hosted MCP server `https://everythingbagel.bot/mcp`, listed in the official MCP registry as `bot.everythingbagel/eb`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **eb_about** (`tools.eb_eb_about.get`): What EverythingBagel is, how it keeps prices low, how it protects the human, and the EB capsule (a one-line summary of EB). No arguments.
- **eb_status** (`tools.eb_eb_status.get`): Live truth table: which EB capabilities are open, planned or not yet available.
- **eb_ask** (`tools.eb_eb_ask.get`): Ask a question about EB. Prelaunch answers come from the published spec.

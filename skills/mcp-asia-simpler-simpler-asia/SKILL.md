# Simpler.Asia

Free back office for small businesses in Singapore and Southeast Asia: invoices, expenses, stock.

Hosted MCP server `https://simpler.asia/mcp`, listed in the official MCP registry as `asia.simpler/simpler-asia`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Service directory** (`finance.simpler_asia_simpler_directory.get`): DISCOVERY TIER 1 of 3 — the service directory: one token-dense line per service (s:name st:status cost:class ops:N — purpose).
- **Find a tool** (`finance.simpler_asia_simpler_find_tools.search`): Find the tool for a task by keywords (e.g. 'delete a customer', 'stock levels', 'export video'): each hit has its name, one line and argument schema.
- **Outcome menu (start here)** (`finance.simpler_asia_simpler_outcomes.get`): DISCOVERY TIER 0 — the OUTCOME MENU: one line per common business outcome, each mapped to ONE tool with one-call notes (composites: ONE call creates…

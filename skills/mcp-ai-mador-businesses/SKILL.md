# Mador: businesses for AI agents

Find businesses that chose to be listed, read their details and send requests they approve.

Hosted MCP server `https://mador.ai/a/mcp`, listed in the official MCP registry as `ai.mador/businesses`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a business** (`search.businesses_trova_attivita.get`): Use it when someone wants a business (a dentist, a real estate agency, a clinic, a lawyer…) in a city or area, possibly for a service or a day. Searches the Mador directory: only businesses that chose to be listed. Returns each business's id (business), name, category, area, language, services and, with a date, whether it is open that day according to its published hours (indicative: free times come from disponibilita). Read-only. Never returns personal data.

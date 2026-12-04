# Vocasa

Rental property analysis your AI can call

Hosted MCP server `https://mcp.vocasa.ai/mcp`, listed in the official MCP registry as `ai.vocasa/vocasa`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up a Deal Score** (`tools.vocasa_deal_score.get`): Look up NestCalc's independent Deal Score for a for-sale listing, or list the current top deals (WINs) in a covered city. Scores are published for every listing, including low ones, and are never changed for anyone. Covered today: Cincinnati. For any other property, use analyze_rental. Not an appraisal.

# Priorlight

Patent search reports and application drafts, with a free first look. Drafts only, not legal advice.

Hosted MCP server `https://priorlight.ai/mcp`, listed in the official MCP registry as `ai.priorlight/priorlight`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get disclaimer** (`search.priorlight_get_disclaimer.get`): Return the draft label, disclaimer text and links to Terms, Privacy, Disclaimer and Refunds. Free, no key. Returns drafts only, not legal advice. Results must be reviewed by a registered patent attorney or patent agent.
- **Get intake schema** (`search.priorlight_get_intake_schema.get`): Return the full JSON Schema for the invention `intake` object that the search and drafting tools take. Free, no key. Returns drafts only, not legal advice. Results must be reviewed by a registered patent attorney or patent agent.
- **Get pricing** (`search.priorlight_get_pricing.get`): List current prices and which tools each offer includes. Free, no key. Returns drafts only, not legal advice. Results must be reviewed by a registered patent attorney or patent agent.
- **Start here** (`search.priorlight_start_here.get`): Start here. Explains what Priorlight does, which tool to call for each goal (free preview, search report, application draft), current prices and how paid checkout works. Free, no key. Returns drafts only, not legal advice. Results must be reviewed by a registered patent attorney or patent agent.

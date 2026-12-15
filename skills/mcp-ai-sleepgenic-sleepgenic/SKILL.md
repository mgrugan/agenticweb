# Sleepgenic

Sleep tracking in context: compare wearable sleep scores and HRV with your baseline. No diagnosis.

Hosted MCP server `https://mcp.sleepgenic.ai/mcp`, listed in the official MCP registry as `ai.sleepgenic/sleepgenic`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Contextualize a wearable sleep score** (`tools.sleepgenic_sleepgenic_sleepscore_contex.get`): Compare a device-specific sleep score with the same person's baseline without assigning a diagnosis or universal quality grade.
- **Look up Sleepgenic methodology** (`tools.sleepgenic_sleepgenic_methodology_looku.search`): Retrieve the public non-diagnostic interpretation methodology for a sleep or recovery topic.
- **Look up sleep screening instrument metadata** (`tools.sleepgenic_sleepgenic_screening_lookup.search`): Retrieve rights-safe purpose, population, recall-period, diagnostic-limit, official-source, and licensing metadata without reproducing questionnaire content.

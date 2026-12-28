# FacturNorm EN 16931 E-Invoice Engine

EU EN 16931 validator & ZUGFeRD/XRechnung/Factur-X compiler for ChatGPT, Claude & Gemini.

Hosted MCP server `https://facturnorm.com/api/mcp`, listed in the official MCP registry as `com.facturnorm/en16931-mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Format XRechnung BR-DE-18 Skonto String** (`tools.en16931_mcp_generate_xrechnung_skonto.get`): Format a compliant KoSIT XRechnung BR-DE-18 Skonto string (#SKONTO#TAGE=...#PROZENT=...#) for BT-20 payment terms.

# FieldPT: refrigerant PT chart, superheat and subcooling

Refrigerant PT lookups plus superheat and subcooling math for R-410A, R-454B, R-32, R-22 and 7 more.

Hosted MCP server `https://qgwbrwqyeyvrilwemtvy.supabase.co/functions/v1/ptc-api/mcp`, listed in the official MCP registry as `cc.ai-systems.fieldpt/pt-chart`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List refrigerants** (`tools.pt_chart_list_refrigerants.get`): List the 11 refrigerants this server covers, with ASHRAE safety class, temperature glide and typical use.

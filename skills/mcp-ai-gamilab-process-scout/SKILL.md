# Process Scout

Map 102 business processes across 8 areas in 2 minutes. Read-only, zero file uploads.

Hosted MCP server `https://mcp.gamilab.ai/mcp`, listed in the official MCP registry as `ai.gamilab/process-scout`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List 8 Process Areas & 102 Business Processes** (`places.process_scout_list_process_areas.get`): Read-only catalog overview of all 8 core business areas and 102 curated processes covered by Process Scout (Czujka firmy). Zero company files accessed or stored.
- **Diagnose Company Processes (5-Question Chat Mode R2)** (`places.process_scout_diagnose_company_processes.get`): Runs Process Scout in stateless 5-question chat mode (R2) with zero local folder access and zero file uploads. Called with no answers, returns the 5 diagnostic questions. Called with answers, returns coverage across 8 areas and 102 processes, spotted traces, main bottleneck area, top 3 operational gaps, and undocumented processes.
- **Get Privacy & Zero-Upload Data Policy** (`places.process_scout_get_privacy_and_data_policy.get`): Explains exactly what Process Scout stores and confirms that zero company files, client records, process maps, or chat answers are uploaded or persisted by this MCP server.

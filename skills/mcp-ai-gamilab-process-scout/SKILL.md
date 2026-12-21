# Process Scout

Map 102 business processes across 8 areas in 2 minutes. Read-only, zero file uploads.

Hosted MCP server `https://mcp.gamilab.ai/mcp`, listed in the official MCP registry as `ai.gamilab/process-scout`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List 8 Process Areas & 102 Business Processes** (`places.process_scout_list_process_areas.get`): Read-only catalog overview of all 8 core business areas and 102 curated processes covered by Process Scout (Czujka firmy). Zero company files accessed or stored.
- **Get Process Documentation Guide** (`places.process_scout_get_process_guide.get`): Returns the full documentation guide for one of the 102 curated business processes, including why it matters, typical owner, inputs/outputs, common gaps, and the 8 structured PROCESSES.md fields for AI assistants. Pass process_id (an ID from list_process_areas or diagnose_company_processes) or query (the process described in plain words, English or Polish). Called with neither, returns starter processes to choose from. Read-only and stateless.
- **Diagnose Company Processes (5-Question Chat Mode R2)** (`places.process_scout_diagnose_company_processes.get`): Runs Process Scout in stateless 5-question chat mode (R2) with zero local folder access and zero file uploads. Called with no answers, returns the 5 diagnostic questions. Called with answers, returns coverage across 8 areas and 102 processes, spotted traces, main bottleneck area, top 3 operational gaps, and undocumented processes.
- **Draft Ready-to-Send Teammate Process Question (Draft Only)** (`places.process_scout_draft_team_process_message.get`): Generates a copy-paste message draft asking a teammate (first name or role only) how they run a specific business process. Read-only draft: never sends emails or messages and rejects email addresses or phone numbers.
- **Get Privacy & Zero-Upload Data Policy** (`places.process_scout_get_privacy_and_data_policy.get`): Explains exactly what Process Scout stores and confirms that zero company files, client records, process maps, or chat answers are uploaded or persisted by this MCP server.

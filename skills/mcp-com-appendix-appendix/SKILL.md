# Appendix

Physician-reviewed medical opinions and prescriptions for AI agents.

Hosted MCP server `https://mcp.appendix.com/mcp`, listed in the official MCP registry as `com.appendix/appendix`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search medical literature** (`tools.appendix_search_knowledge_base.search`): Search Appendix's medical knowledge base for clinical literature, treatment guidelines, and reference material to help the user describe their medical issue
- **List conditions & medications** (`tools.appendix_list_conditions.get`): List all conditions and medications available through Appendix

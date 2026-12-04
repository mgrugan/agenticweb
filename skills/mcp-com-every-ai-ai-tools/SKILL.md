# EveryAI

Pick the right AI tool for any task: search 2,000+ reviewed AI tools, or list yours on EveryAI.

Hosted MCP server `https://api.every-ai.com/mcp`, listed in the official MCP registry as `com.every-ai/ai-tools`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI tools** (`search.ai_tools_search_tools.search`): Keyword search of the EveryAI directory, up to 50 results: use it to browse a category, list what exists for a topic, or find a tool by name. To choose a tool for a user's task, call recommend_tool instead (it applies constraints, explains each pick and ranks without regard to payment). Results carry the EveryAI page, website, category and a short description; ties go to listings marked "featured", which are paid placements.
- **List categories** (`search.ai_tools_list_categories.get`): EveryAI's categories with their use cases (subcategories), hub pages and how many tools each has.
- **Featured listing offer** (`search.ai_tools_get_featured_offer.get`): What a Featured listing on EveryAI costs (one-time, no subscription), what it includes, and how a founder buys it. Pass the founder's country for their price.

# Psychiatry for Children

Clinician-reviewed library on child psychiatric evaluation and medication decision-making.

Hosted MCP server `https://childpsychiatry.ai/api/mcp/v1`, listed in the official MCP registry as `ai.childpsychiatry/library`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search articles** (`tools.library_search_articles.search`): Full-text search of the clinician-reviewed pediatric psychiatry articles on Psychiatry for Children, written for parents and caregivers of children. Returns title, slug, summary and URL. Without a query, returns the most recent articles.
- **List articles** (`tools.library_list_articles.get`): Paginated list of every clinician-reviewed article on Psychiatry for Children. Returns title, slug, summary and URL. Call get_article for the full text.
- **About this microsite** (`tools.library_get_microsite_info.get`): Identity, audience, focus, sponsor relationship to Emora Health, and links for Psychiatry for Children. Points to Emora Health's MCP server for clinical care.
- **Get crisis resources** (`tools.library_get_crisis_resources.get`): Returns the crisis resources: 911, the 988 Suicide and Crisis Lifeline and Crisis Text Line. Call it any time the user mentions self-harm, suicidal thoughts, or someone in danger.

# Life Scenario

For parents and teachers: SEL trait guides, practice scenarios, what-to-say guides (ages 6-14).

Hosted MCP server `https://lifescenario.ai/api/mcp`, listed in the official MCP registry as `ai.lifescenario/info`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List SEL traits** (`tools.info_list_traits.get`): Lists the 15 social and emotional learning (SEL) traits Life Scenario practises, each with a plain-language description and the everyday skills it covers. For questions about what a trait means for a child aged 6–14.
- **Get a what-to-say guide** (`tools.info_get_what_to_say.get`): Finds the published Life Scenario page for parents that best matches a topic (for example: "nobody will play with me", "being teased", "a friend wants to copy my child's homework"): a "What to say" guide or a scenario page (one situation, with example replies by age), whichever is closer. Returns its short answer, the key lines a child can say, its URL and, when it has one, a practice_url: a practice scenario on a similar situation that the adult can open with the child without signing up. If no guide or scenario page on that topic is published, returns status "no_article_yet" and, when a publ
- **Life Scenario overview** (`tools.info_get_site_overview.get`): Factual overview of Life Scenario: what the SEL practice game for children aged 6–14 does, what it is not, how child safety is handled, what this server can and cannot see, and key links.

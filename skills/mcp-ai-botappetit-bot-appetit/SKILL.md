# Bot Appétit

Can a machine consume this page? AEO, SEO and performance scans. Page scans need no account.

Hosted MCP server `https://botappetit.ai/mcp`, listed in the official MCP registry as `ai.botappetit/bot-appetit`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the checks** (`tools.bot_appetit_list_checks.get`): List every check Bot Appétit runs on a page, grouped by category, with the id of each. Use the id with explain_check for what a check means and what good looks like. Every check asks one question: can a machine consume this page?
- **Ask for a whole-site scan** (`tools.bot_appetit_request_site_scan.get`): A whole-site scan reads a representative sample of a site, up to 1,000 pages at no cost, and needs a person with a Bot Appétit account (all accounts are free), and an agent never creates one. One site is scanned by one scan at a time, so a site whose scan is already running is read once that scan finishes. This returns exactly what the person must do, in order: connect this agent to their account (a one-time approval in their browser), after which start_site_scan, site_scan_status, list_sites and the other account tools work. For a single page, use scan_page instead, which is free and needs no
- **The leaderboard** (`tools.bot_appetit_leaderboard.get`): The highest-scoring sites by category, from the latest Bot Appétit scan of each site's homepage: rank, host, score out of 100, grade and a link to the full report. Call it with no category to see the top of every category, or with a category id for that board. Only sites that were scored on the current rules are ranked; a site that blocked our scanner is never ranked.

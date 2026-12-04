# Get2Great — management and selection science magazine

Read-only Get2Great magazine essays on who is good at a job, and the management-tool catalog.

Hosted MCP server `https://get2great.com/api/mcp`, listed in the official MCP registry as `com.get2great/get2great-discovery`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Get2Great magazine articles** (`shopping.get2great_discovery_list_magazine_articles.get`): List the launch-cohort magazine essays on selection science and better management. Known slugs (7): how-to-tell-whos-good, the-numbers-moved, structure-is-the-tool, grading-on-vibes, score-before-you-talk, two-thousand-jobs, ….
- **Search magazine articles** (`shopping.get2great_discovery_search_magazine_articles.search`): Substring search across magazine title, dek, pattern, and body.
- **List management and HR tools** (`shopping.get2great_discovery_list_management_tools.get`): List the Get2Great-lane manager-facing tools (strategy frameworks + management/HR practice). Metadata only — execution endpoints are auth-gated elsewhere.
- **Get published cohort status** (`shopping.get2great_discovery_get_cohort_status.get`): Returns the published filing count for a Get2Great Snowball cohort (default: turnover). A count below the release threshold is withheld — filed is null, below_reporting_threshold is true. Valid verticals: turnover, engineering-ttf, saas-frt.
- **List Get2Great feeds** (`shopping.get2great_discovery_list_get2great_feeds.get`): List Get2Great's free machine-readable feeds. OpenAPI at https://get2great.com/openapi.json.

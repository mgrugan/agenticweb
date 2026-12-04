# r4ck

Server/VPS/GPU offer search (r4ck.dev)

Hosted MCP server `https://r4ck.dev/mcp`, listed in the official MCP registry as `com.profullstack/r4ck`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Servers for Sale** (`search.r4ck_search_servers.search`): Search every offer by spec, price and place. Returns rows, how the sentence was understood, and facet counts for narrowing. Prices carry the billed amount and an estimated USD per month. Pass per_provider (1-50) to keep at most N rows per provider, for a list that spans providers; page with limit/offset.
- **Cheapest Servers Meeting a Spec** (`search.r4ck_cheapest.get`): The lowest priced rows that meet the given minimums, ranked by estimated monthly USD, across providers: at most 2 rows per provider by default (per_provider, 0 = every row; no cap when a provider is named). Page with limit/offset; total counts rows under the cap, matched counts every matching row.
- **Parse Query into Filters** (`search.r4ck_parse_query.search`): See how a sentence would be read, without running it.
- **Facet Counts** (`search.r4ck_facets.get`): Every facet value with its count, under an optional filter set.
- **List Providers** (`search.r4ck_list_providers.get`): Hosting providers with their automation (api, cli, terraform, mcp), country, categories and runtimes. Filter with has, country, category, runtime, q.
- **Hosting Deals** (`search.r4ck_deals.get`): Current hosting deals and industry stories.

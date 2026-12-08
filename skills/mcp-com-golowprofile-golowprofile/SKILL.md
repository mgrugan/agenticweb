# Go Low Profile

US home-address privacy: public records, people-search opt-outs, private home buying.

Hosted MCP server `https://golowprofile.com/mcp`, listed in the official MCP registry as `com.golowprofile/golowprofile`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_datasets** (`places.golowprofile_list_datasets.get`): List published datasets, with scope, version and verified date. Research drafts are excluded.
- **list_pages** (`places.golowprofile_list_pages.get`): List Go Low Profile's public pages and guides with a one-line description of each.
- **Search Go Low Profile public content** (`places.golowprofile_search.search`): Find public privacy and public-records guides. Returns titles, snippets, citation URLs and retrieval times from a dated lexical catalog of golowprofile.com, for example 'change of address' or 'school directory'. Each snippet is the passage that best matches. Public source retrieval only; no booking, purchasing or personalized advice.

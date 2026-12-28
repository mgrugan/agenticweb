# Jack

Search open jobs and companies without an account. Sign in and Jack finds roles that fit you.

Hosted MCP server `https://platform.jackandjill.ai/mcp/jack/v1/`, listed in the official MCP registry as `ai.jackandjill/jack`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search open roles** (`search.jack_search_roles.search`): Search the open roles Jack & Jill tracks. Needs no account and saves nothing. Describe what the person wants in `q`, in their own words, such as `backend engineer at an early climate startup`: roles are matched by meaning as well as by the words, best match first. Without `q`, the newest come first. Every other argument is a strict filter, so a place, level, pay or visa need belongs there and not in `q`. `company` takes the `id` search_companies gives, or a role's `company.id`, and on its own lists that company's roles, newest first, a job posted twice once, where get_company shows the newest 
- **Search companies** (`search.jack_search_companies.search`): Search the companies Jack & Jill tracks. Needs no account and saves nothing. Put a company's name in `q`, or describe what the person wants in a company, in their own words: a company of that name comes first, then the best matches by meaning and by the words. Without `q`, the most recently funded come first. `country`, `metro` and `remote` are strict filters, so a place belongs there and not in `q`. A page holds up to 25 companies, each with its one-liner, sector, headcount, headquarters, total funding in USD and `links.page` to give the person. `total.count` is how many match, null when they
- **List search filters** (`search.jack_list_search_filters.search`): Every argument search_roles and search_companies take, what each means, and the values `metro`, `country`, `level`, `visa` and `remote` accept, with labels. Needs no account. Call it for the levels, or to see which cities `metro` covers.

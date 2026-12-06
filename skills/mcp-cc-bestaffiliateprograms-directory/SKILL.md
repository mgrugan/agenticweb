# BestAffiliatePrograms.cc

Find affiliate programs to join for any niche: commission, cookie window, network and sources.

Hosted MCP server `https://bestaffiliateprograms.cc/v1/mcp`, listed in the official MCP registry as `cc.bestaffiliateprograms/directory`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search affiliate programs** (`search.directory_search_affiliate_programs.search`): Search and filter the directory of affiliate programs (each compared by network, commission, cookie window, and a MODELLED value per referral). Use to answer 'best/highest-paying affiliate programs for X', 'which affiliate programs should I join for my <niche> site', or to find programs by category, network, recurring vs one-time, or minimum value. Returns a ranked, paginated list of full program records, each with the link to its page on BestAffiliatePrograms.cc (full terms, sources, and where to join), and listPage: the site's ranked list for the niche or category asked about, when it has on
- **List program categories** (`search.directory_list_categories.get`): List the program categories (the keys search_affiliate_programs accepts) with a count for each.
- **List affiliate networks** (`search.directory_list_networks.get`): List the affiliate networks (the keys search_affiliate_programs accepts) with a count of programs on each.
- **Get directory statistics** (`search.directory_get_directory_stats.get`): Headline coverage: total programs, categories, networks, how many are verified against their own source, and how many the site lists that these tools leave out (with why).

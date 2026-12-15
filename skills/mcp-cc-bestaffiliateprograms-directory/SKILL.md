# BestAffiliatePrograms.cc

Find affiliate programs to join for any niche: commission, cookie window, network and sources.

Hosted MCP server `https://bestaffiliateprograms.cc/v1/mcp`, listed in the official MCP registry as `cc.bestaffiliateprograms/directory`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search affiliate programs** (`search.directory_search_affiliate_programs.search`): Search and filter the directory of affiliate programs (each compared by network, commission, cookie window, and a MODELLED value per referral). Use to answer 'best/highest-paying affiliate programs for X', 'which affiliate programs should I join for my <niche> site', or to find programs by category, network, recurring vs one-time, how they pay (per lead, through PayPal, weekly, lifetime recurring, low payout minimum, long cookies), or minimum value. Returns a ranked, paginated list of full program records, each with the link to its page on BestAffiliatePrograms.cc (full terms, sources, and whe
- **List program categories** (`search.directory_list_categories.get`): List the program categories (the keys search_affiliate_programs accepts) with a count for each.
- **List affiliate networks** (`search.directory_list_networks.get`): List the affiliate networks (the keys search_affiliate_programs accepts) with a count of programs on each.
- **Get directory statistics** (`search.directory_get_directory_stats.get`): Headline coverage: total programs, categories, networks, how many are verified against their own source, and how many the site lists that these tools leave out (with why).
- **Build a niche recurring affiliate stack** (`search.directory_build_affiliate_stack.get`): Return a curated 4-to-5 program recurring affiliate stack for a given audience niche (email-newsletters, ai-tools, hosting, seo-content, affiliate-software, ecommerce, finance), with verified recurring commission rates, cookie windows, and links to each program's terms page and the interactive /stack-builder planner.
- **Get 2027 affiliate commission benchmarks** (`search.directory_get_commission_benchmarks.get`): Return verified median affiliate commission rates, recurring share, and cookie windows across industries (overall and per category), derived from published program terms, with links to /affiliate-commission-rates and /tools/commission-calculator.

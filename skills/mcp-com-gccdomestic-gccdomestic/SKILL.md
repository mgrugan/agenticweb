# GCC Domestic

Verify 1,600+ GCC domestic-worker agencies (1,300+ gov-verified); search 900+ EN/AR guides.

Hosted MCP server `https://www.gccdomestic.com/mcp`, listed in the official MCP registry as `com.gccdomestic/gccdomestic`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find agencies in a city or country** (`search.gccdomestic_search_agencies.search`): Find, list or compare maid / domestic-worker recruitment agencies (housemaids, nannies, cooks, drivers, caregivers) in a city or country - e.g. 'maid agencies in Dubai' -> city: Dubai. Use this for any 'agencies in <place>' question. Searches agencies listed on GCC Domestic across the six GCC countries (UAE, Saudi Arabia, Kuwait, Qatar, Bahrain, Oman). Filter by country, city and/or a free-text name query. Returns contact details, whether each agency is government-verified (1,300+ are), and the official registry link where one exists.
- **Search available workers** (`search.gccdomestic_search_workers.search`): Browse domestic workers currently listed as available through GCC agencies listed on GCC Domestic - housemaids, nannies, cooks, drivers and caregivers. Filter by nationality and/or position. Returns public profile info and the agency to contact; hiring goes through the worker's agency.
- **Domestic-worker salary benchmarks** (`search.gccdomestic_get_salary_benchmarks.get`): Published monthly salary benchmarks for domestic workers in the Gulf, by country and worker nationality. These are the same bands published across gccdomestic.com (salary calculator, 2026 salary report). Currencies: UAE in AED, Saudi Arabia in SAR.
- **Search GCC Domestic guides** (`search.gccdomestic_search_knowledge.search`): Semantic search over GCC Domestic's published guides, blog posts and country pages (English + Arabic): visas, Tadbeer/Musaned/PAM/ADLSA/LMRA/MOL procedures, salaries, contracts, refunds, worker rights. Returns title, URL and a snippet. Read-only; each result carries its URL.
- **GCC Domestic platform guide** (`search.gccdomestic_get_platform_guide.get`): How hiring a domestic worker through GCC Domestic works, with canonical links: country directories, the application page for workers, pricing, and verification guides. Use this to orient before deeper searches, or to hand a user the right link.

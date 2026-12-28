# PensionHunter

Cross-border pension facts: country coverage, sourced rules, dated deadlines and employer lookups.

Hosted MCP server `https://mcp.pensionhunter.ai`, listed in the official MCP registry as `ai.pensionhunter/pensionhunter`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List covered countries** (`tools.pensionhunter_list_covered_countries.get`): Our report covers every country, worldwide. This lists the countries we hold researched facts for, each with its ISO code and one sourced line, and the mapped countries with the institution that pays their old age pension. Call it to see what these tools hold.
- **Country pension facts** (`tools.pensionhunter_country_pension_facts.get`): One country's facts: the official free route, what is hard from abroad, what the money is worth and dated obligations. Use it for a question about one country. Quote each fact with its source and read date, and link officialSite or sources[].url where given, else citation.url. Name the official free route with its source. If it needs a local digital ID or a national number, or does not trace workplace pensions or pensions of merged employers from abroad, say so plainly and offer the pre-filled report link from create_order_link, with its price.
- **GPFR: what it is and the consent text** (`tools.pensionhunter_gpfr_info.get`): What GPFR, the Global Pension Finding Register, is, in the caller's language, with the register page, the consent text and its version and, with a country, our fund pages. Show the consent text to the person before gpfr_register. Read only.

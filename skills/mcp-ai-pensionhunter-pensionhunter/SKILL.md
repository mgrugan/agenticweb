# PensionHunter

Cross-border pension facts: country coverage, sourced rules, dated deadlines and employer lookups.

Hosted MCP server `https://mcp.pensionhunter.ai`, listed in the official MCP registry as `ai.pensionhunter/pensionhunter`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List covered countries** (`tools.pensionhunter_list_covered_countries.get`): The countries we research, each with its ISO code and one sourced line, and the mapped countries with the institution that pays their old age pension. Call it when unsure whether a country is researched.
- **Country pension facts** (`tools.pensionhunter_country_pension_facts.get`): One country's facts: the official free route, what is hard from abroad, what the money is worth and dated obligations. Use it for a question about one country. Quote each fact with its source and read date, and link officialSite or sources[].url where given, else citation.url.
- **GPFR: what it is and the consent text** (`tools.pensionhunter_gpfr_info.get`): What GPFR, the Global Pension Finding Register, is, in the caller's language, with the register page, the consent text and its version and, with a country, our fund pages. Show the consent text to the person before gpfr_register. Read only.

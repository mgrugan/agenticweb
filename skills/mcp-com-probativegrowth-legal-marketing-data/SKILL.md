# Probative legal-marketing data

Open US legal-marketing datasets with sources and DOIs, one server per dataset. CC BY 4.0.

Hosted MCP server `https://probativegrowth.com/mcp`, listed in the official MCP registry as `com.probativegrowth/legal-marketing-data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What changed** (`data.legal_marketing_data_whats_new.get`): What changed lately in any of the datasets (or only the `datasets` named), newest first, with the date and source of each. Optional `since` (YYYY-MM-DD).
- **How to cite** (`data.legal_marketing_data_cite.get`): How to cite a dataset, a state or one record: the citation sentence, credit line, DOI and URL to cite. CC BY 4.0 asks for credit and a link.
- **List the datasets** (`data.legal_marketing_data_list_datasets.get`): Every public dataset on this server: what it covers, its version, DOI, license (CC BY 4.0), credit line, last-checked date, the page to cite, its files and its tools.
- **Ad-platform policies for law-firm ads** (`data.legal_marketing_data_get_ad_platform_policies.get`): What Google Ads, Local Services Ads, Microsoft, Meta, LinkedIn, YouTube and ChatGPT ads allow for law-firm ads: eligibility, verification, targeting, creative. Results are not legal advice.
- **Law-firm marketing benchmarks** (`data.legal_marketing_data_get_benchmark.get`): Law-firm marketing benchmarks (ad costs, call outcomes, speed to sign), as bands, tiers and rounded values with the methods page to cite.
- **Bar ethics opinions on lawyer marketing** (`data.legal_marketing_data_search_ethics_opinions.search`): Bar ethics opinions (ABA and state) on lawyer marketing, e.g. pay-per-lead, Google reviews, AI chatbots, referral fees, social media. Results are not legal advice.

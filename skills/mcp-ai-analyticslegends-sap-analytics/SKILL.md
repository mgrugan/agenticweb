# Analytics Legends — SAP AI & Analytics MCP Server

SAP AI & analytics market data for agents: SAP firms, day rates, jobs, Joule & BDC news

Hosted MCP server `https://analyticslegends.ai/mcp`, listed in the official MCP registry as `ai.analyticslegends/sap-analytics`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find the answer to an SAP AI & analytics problem** (`finance.sap_analytics_find_answers.search`): Start here for an SAP AI & analytics PROBLEM, asked in EN, FR or DE (agents in production, Joule value, BW 7.5 cliff, BDC vs Datasphere vs Databricks…). Returns up to 3 tracked challenges: short answer, shipped, announced, next steps, citation_url. Empty = not a tracked challenge; try search_concepts. Public.
- **Search the SAP AI & analytics firm directory** (`finance.sap_analytics_search_firms.search`): Search SAP AI & analytics service providers (consultancies, Big-4, agencies, SAP partners, platforms). Returns slug, name, HQ, website, claim, sap_signal_band; SAP end-customers are in find_sap_clients. Public.
- **Count the firm directory by country, region, kind, module or SAP signal** (`finance.sap_analytics_count_firms_by.get`): Count the firm directory by country, region, kind, module or sap_signal_band, with search_firms' filters, instead of paging search_firms to tally. Rows: value, n; the tail folds into '(other)'. Public.
- **List firm kinds with live counts** (`finance.sap_analytics_list_firm_kinds.get`): The organisation kinds of the firm directory with a live count each — the vocabulary of search_firms' `kind`. Public, complete without a key.
- **List the CV/profile platforms a consultant can sign up on** (`finance.sap_analytics_list_freelance_platforms.get`): Platforms where an SAP consultant can create a profile (freelance marketplaces, job boards, expert networks), with signup URL, confidence grade, assessment date. Public, complete without a key.
- **Search the public SAP AI & analytics contract radar** (`finance.sap_analytics_find_opportunities.search`): Search public SAP AI & analytics postings. Mostly PERMANENT roles: set employment_type for freelance questions. A posting in several cities is one row (`locations`). Public, except the link to the original listing (paid).

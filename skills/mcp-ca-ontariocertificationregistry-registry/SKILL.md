# Ontario Certification Registry

Ontario trade certification facts with sources: compulsory trades, TSSA certificates, exams.

Hosted MCP server `https://mcp.ontariocertificationregistry.ca/mcp`, listed in the official MCP registry as `ca.ontariocertificationregistry/registry`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Ontario trades** (`data.registry_search_trades.search`): Search Ontario's 144 prescribed skilled trades by official name, everyday name or trade code (for example '309A', 'car mechanic', 'barber', 'crane'). Returns matching trades with their code, sector, whether certification is compulsory, and the page URL.
- **The 23 compulsory trades** (`data.registry_list_compulsory_trades.get`): List all 23 trades Ontario classifies as compulsory under O. Reg. 876/21, s. 2, with codes and links to each record.
- **Search TSSA fuel certificates** (`data.registry_search_certificates.search`): Search TSSA fuel industry certificates by code or name (for example 'G2', 'gas technician', 'propane', 'oil burner'). These are separate from skilled trades: gas, propane and oil heat work is certified by TSSA under O. Reg. 215/01.
- **How many are certified, who finishes, what they earn** (`data.registry_get_trade_stats.get`): Published statistics for one trade: how many people hold the certificate in Ontario, how many earn one a year (with age, gender and country of training), new and registered apprentices, the share who finish, income after certifying, pay range, and where in Ontario the job postings are. Give a province to get Statistics Canada's figures there beside Ontario's. Without a trade it returns the totals for Ontario, Canada or another province. Every figure carries its year and its source.
- **Compare trades by the numbers** (`data.registry_rank_trades.get`): Rank trades by one published figure: people certified, newly certified in a year, share of women, income two years after certifying, share of apprentices who finish, or new apprentices. Answers questions such as 'which trades pay the most' or 'which apprenticeship do people actually finish'.
- **Workplace fatality and injury counts** (`data.registry_get_safety_stats.get`): Ontario workplace fatality and critical injury counts by sector (construction, industrial, mining), 2016 to 2025, from the Ministry of Labour. Sector level only: Ontario does not publish injury data by the injured worker's trade.

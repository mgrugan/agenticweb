# Aardvark Labs Research

Search equity research, earnings recaps, ratings history, financial model previews and DNS data.

Hosted MCP server `https://research.aardvarklabs.co/api/mcp`, listed in the official MCP registry as `co.aardvarklabs.research/equity-research`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List datasets** (`search.equity_research_list_datasets.get`): Lists the available internet infrastructure datasets with coverage dates, provider definitions (which MX or DNS host suffixes count for each provider), units, and method notes.
- **Get email routing shares** (`search.equity_research_get_mail_routing.get`): Monthly share of S&P 500 and Russell 2000 company domains by inbound email provider (Proofpoint, Microsoft, Mimecast, Cisco, Symantec, other), in whole percent, from the preferred MX record.
- **Get hosting and DNS shares** (`search.equity_research_get_hosting_shares.get`): Monthly share of reported counts across Hurricane Electric's top 100 hosts by provider (GoDaddy, Cloudflare, Google Domains, Alibaba Cloud, Namecheap, other), in whole percent.
- **Search equity research reports** (`search.equity_research_search_reports.search`): Search published Aardvark Labs equity research reports (earnings recaps, previews, S-1 analyses, initiations) by ticker, keyword, rating, or type. Returns canonical URLs, ratings, headlines, and links to Excel financial model pages when available.

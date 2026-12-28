# Neutral (public)

Neutral, the capital layer for AI compute: GPU financing, buying and selling compute, AI chip pages.

Hosted MCP server `https://computeneutral.com/public-mcp`, listed in the official MCP registry as `com.computeneutral/public`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Neutral** (`tools.public_about_neutral.get`): Who Neutral is, what it works on, its offices, what the website covers and how to start a conversation with the team. Call this first.
- **Search Neutral's website** (`tools.public_search_site.search`): Search every public page of computeneutral.com: the service pages for compute financing, buying and selling compute and partners, AI chip pages (NVIDIA, AMD, Google TPU, AWS Trainium, Intel Gaudi, Cerebras, Groq and others, with comparisons and dated public prices), guides to GPU and data center financing, financing structures, research on financing deals, compute pricing, a glossary, news, offices and careers. Returns the best pages with a summary, an excerpt and the URL to cite.
- **List pages** (`tools.public_list_pages.get`): The map of the public website: every section with its page count, or every page of one section with a one-sentence summary.
- **How to work with Neutral** (`tools.public_how_to_engage.get`): The next step for someone with a live need: how to book a call with Neutral's team, what an inquiry should say, where the offices are, and the published pages most useful for that kind of company.
- **Find a GPU product** (`tools.public_find_products.search`): The products of computeneutral.com: one request page for each GPU model and term, to rent the capacity (action rent) or to sell it (action sell). Covers H100, H200, B200, B300, GB200 NVL72, GB300 NVL72, A100, L40S, RTX PRO 6000, 8-GPU HGX nodes and InfiniBand or RoCE clusters, on demand, for 1 month, 6 months, 12 months or 3 years. Returns each matching product with its page URL, what it prefills and the details still needed to send a request with request_compute. Leave every filter out for the whole catalog.

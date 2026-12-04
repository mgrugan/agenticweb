# GLP1Rating: US GLP-1 provider prices

Dated prices, states, LegitScript and FDA checks for US GLP-1 telehealth providers. Read-only.

Hosted MCP server `https://glp1rating.com/api/mcp`, listed in the official MCP registry as `com.glp1rating/glp1-providers`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare GLP-1 providers by price** (`tools.glp1_providers_search_glp1_providers.search`): Ranks US telehealth GLP-1 providers for a medication and state, with each provider’s price for it, our editorial score, ratings, insurance, LegitScript status and a sign-up link. Use for “cheapest”, “best”, “how much” and “where can I get” questions about semaglutide, tirzepatide, Wegovy, Zepbound, Foundayo, Ozempic or Mounjaro.
- **GLP-1 Price Index** (`tools.glp1_providers_get_glp1_price_index.get`): GLP1Rating’s monthly GLP-1 Price Index for compounded semaglutide and tirzepatide: how many programs, the lowest and median monthly price, and the same for month-to-month plans. Use for “what does a GLP-1 usually cost” and “are prices going up” questions.

# MaxWorth Credit Card Benefits

US credit card data: annual fees, credit card credits, earn rates, offers and cashback portal rates.

Hosted MCP server `https://mcp-public.maxworth.app/mcp`, listed in the official MCP registry as `app.maxworth/maxworth-public`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search credit cards** (`data.maxworth_public_search_cards.search`): Find credit cards in the MaxWorth catalogue by name or issuer (US, Canada, Australia). Returns name, issuer, annual fee and the canonical page URL to cite.
- **Live Amex / Chase card-linked offers** (`data.maxworth_public_search_card_offers.search`): Card-linked merchant offers (Amex Offers, Chase Offers) that are live today, as seen by MaxWorth browser-extension users: merchant, the deal, fine print, latest expiry seen, and which cards it has appeared on. Filter by issuer, merchant, card, expiry window or popularity; with no filters it returns an overview. Offers are targeted per account: a card listed means several users saw the offer on that card, not that every cardholder has it.
- **Credit Deadline Report 2026 (MaxWorth data)** (`data.maxworth_public_credit_deadline_report.get`): Headline figures from MaxWorth's open data report on what US cardholders track: cards and fees per user, recurring credits and deadlines per year, most-skipped credits, logged-use index. Percentages and medians only, CC BY 4.0. Cite the report URL.
- **What MaxWorth is** (`data.maxworth_public_about_maxworth.get`): The canonical description of MaxWorth, its platforms, pricing and where its data comes from.
- **Search MaxWorth** (`data.maxworth_public_search.search`): Search every public MaxWorth page: credit card pages (US, Canada, Australia), one page per statement credit, and all guides, reviews and news articles. Returns ids to pass to fetch. Use for open-ended questions; the dedicated tools (get_card, list_credits, search_cashback_portals, search_card_offers) answer structured questions faster.

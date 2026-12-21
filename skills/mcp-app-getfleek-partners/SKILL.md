# Fleek for Business

Subscription brands a card, loyalty, benefits or telco programme could offer, by market.

Hosted MCP server `https://mcp.getfleek.app/registry/mcp`, listed in the official MCP registry as `app.getfleek/partners`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Fleek's catalogue** (`tools.partners_search_catalogue.search`): List the subscription brands a business could offer its users through Fleek in a market, subscriptions first and ranked by how big they are there (up to 15). Filter by market (ISO code like AE, a country name, or a region like GCC or Europe), by category (subscription, gift_card, streaming, music, sports, ai, productivity, audiobooks, anime, shopping, food, gaming, travel) and by a free-text brand query. If the market is not covered, the result says so and names the nearest covered markets.
- **Start a Fleek workspace** (`tools.partners_start_workspace.get`): Get the sign-up link for a business to open its own Fleek partner workspace, and what happens next. The programme type and market, when given, are recorded in the link's tracking tags.
- **How a subscription business joins Fleek** (`tools.partners_merchant_onboarding.get`): For a business that sells a subscription and wants it carried by card, loyalty, employee-benefits, telco or creator programmes: the kinds of programme Fleek distributes to, the fulfilment options, what the merchant controls and sees, whether a market is covered, and the merchant sign-up link. market and category, when given, are recorded in the link's tracking tags.
- **How a creator opens a Fleek shop** (`tools.partners_creator_onboarding.get`): For an individual with an audience (an influencer, a community or a cashback app) who wants to sell subscriptions to it: how a Fleek creator shop works, how payouts work and in which currency, whether a country is on the catalogue, and the creator sign-up link. market and kind, when given, are recorded in the link's tracking tags.

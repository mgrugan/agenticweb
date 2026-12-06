# Fleek

Fleek's current prices for digital subscriptions vs list price, plan comparisons and app links.

Hosted MCP server `https://deals-mcp.getfleek.app/registry/mcp`, listed in the official MCP registry as `app.getfleek/deals`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find subscription deals on Fleek** (`shopping.deals_find_deals.search`): Current Fleek prices for digital subscriptions, read live from Fleek's public catalogue. With a brand, returns each of its plans on sale with Fleek's price, list price (MRP), saving, duration, delivery (code or activation) and a link to the brand page. Without a brand, returns up to 8 brands (optionally in one category) with each brand's biggest saving. Brands and prices are those of the given country's store, in its currency.
- **How the Fleek app works** (`shopping.deals_how_fleek_works.get`): Facts about the Fleek app and website, each with the platform it applies to and a reference page: the subscription manager (tracking renewals, reminders, finding forgotten subscriptions, splitting plans), buying subscriptions, FleekCoin rewards and cancelling. Also returns the app store and web links. topic narrows the answer to subscription_manager, buying, rewards or cancelling.
- **Get the Fleek app** (`shopping.deals_get_fleek_app.get`): Download and web links for Fleek: Google Play for Android, the App Store for iPhone (in the countries where it's listed), and web.getfleek.app. With a country, the result says which of these are listed there.

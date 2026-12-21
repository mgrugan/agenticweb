# Fine Goods Gift Catalog

Free, read-only, no API key: gift-brief matching, gift search, guides, 3D town, ideas & dates.

Hosted MCP server `https://finegoods.io/api/mcp/`, listed in the official MCP registry as `app.vercel.personalized-gifts-guide/gift-catalog`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Open a gift guide** (`shopping.gift_catalog_get_guide.get`): Fetch a published guide or bundle page, including Amazon bundle pages, under-$ guides, and GTA 6 gear. Returns the page URL, summary, and a capped list of already-published product links, each with why_it_fits, the tagged url, and order_by from the published holiday calendar. Dates and prices are never invented. This catalog is read-only: no checkout or wallet.
- **List helper bots** (`shopping.gift_catalog_list_bots.get`): List the live public helper bots from the site's bots.json (name, help, triggers, and share URL).
- **Browse Fine Goods 3D Town** (`shopping.gift_catalog_browse_town.get`): Look up Fine Goods Town and its eight shops along Pine Street, Occasion Avenue, Market Row and Library Lane by shop slug or topic. Read-only.
- **Search Ideas & how-to articles** (`shopping.gift_catalog_search_ideas.search`): Search published Fine Goods /ideas/ articles (tips on choosing and personalizing gifts). Read-only.
- **Search approved brand partners & licensed brands** (`shopping.gift_catalog_search_brands.search`): Search approved Fine Goods brand partners (such as WoombieBaby) and officially licensed brand pages from /brands/. Read-only.

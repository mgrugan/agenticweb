# Gift Catalog by Personalized Gifts Guide

Free, read-only, no API key: filtered gift search, gift guides, helper bots, holiday order-by dates.

Hosted MCP server `https://personalized-gifts-guide.vercel.app/api/mcp/`, listed in the official MCP registry as `app.vercel.personalized-gifts-guide/gift-catalog`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Open a gift guide** (`shopping.gift_catalog_get_guide.get`): Fetch a published guide or bundle page, including Black Friday, Amazon bundle pages, under-$ guides, and GTA 6 gear. Returns the page URL, summary, and a capped list of already-published product links, each with why_it_fits, the tagged url, and order_by from the published holiday calendar. Dates and prices are never invented. This catalog is read-only: no checkout or wallet.
- **List helper bots** (`shopping.gift_catalog_list_bots.get`): List the live public helper bots from the site's bots.json (name, help, triggers, and share URL).

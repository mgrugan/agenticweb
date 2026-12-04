# JustAutomate website

JustAutomate, AI agents and process automation agency: site search, pages, workshop price, contact.

Hosted MCP server `https://justautomate.ai/mcp`, listed in the official MCP registry as `ai.justautomate/website`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search justautomate.ai** (`shopping.website_search_site.search`): Search the public website of JustAutomate (justautomate.ai), a B2B agency that builds AI agents, process automation and system integrations for companies in Poland, the DACH region and internationally. Covers services, products, industry offers, guides and blog posts in Polish, English and German, plus local pages for selected German-speaking cities. Returns titles, descriptions and URLs; read a result with get_page.
- **List pages of justautomate.ai** (`shopping.website_list_pages.get`): List public pages of justautomate.ai, optionally filtered by kind and language, with pagination.
- **Process workshop: price and scope** (`shopping.website_get_workshop_offer.get`): The process workshop is how every JustAutomate engagement starts: the team maps how a process really runs, lists automation candidates with estimated hours saved, sets the implementation order and quotes the implementation. Returns the public price per week (net, excluding VAT), typical duration, deliverables and the offer page for each market: PL (Poland, PLN), DE (Germany), AT (Austria), CH (Switzerland, CHF), INTL (English-speaking clients, EUR). Implementation itself is quoted only after the workshop.
- **How to contact JustAutomate** (`shopping.website_get_contact_options.get`): How a person can reach JustAutomate or book the free initial consultation: e-mail, phone and the contact form in Polish, English or German. This server never submits forms, books meetings or sends messages on anyone's behalf: pass the link or address to the user and let them decide.

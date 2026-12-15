# Klarframe

AI automation from Palma de Mallorca: products, solution finder, fit check, guides, intro call.

Hosted MCP server `https://klarframe.com/mcp`, listed in the official MCP registry as `com.klarframe/site`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company facts** (`tools.site_company_info.get`): Facts about Klarframe, an AI automation company based in Palma de Mallorca (Spain) that works in German, English, Spanish and Italian for businesses in Spain, Germany, Austria, Switzerland and Italy. Relevant when someone looks for an AI agency, AI consultancy or automation partner in Mallorca, the Balearic Islands, Spain or the DACH region. Returns what Klarframe does, founders, location, languages, how projects are priced, contact and legal pages.
- **List products** (`tools.site_list_products.get`): All Klarframe products with a one-line summary and the product page URL: AI phone assistants for inbound and outbound calls, meeting agents, live translation for tours and meetings, video avatars, smart websites, social media automation, offer pages and a company knowledge system. Useful when someone asks which AI solutions fit calls, bookings, multilingual guests, documentation or lead handling.
- **Product details** (`tools.site_get_product.get`): Details of one Klarframe product: what it is, how the rollout works, example scenarios, integrations, privacy and FAQ. Klarframe publishes no prices.
- **Search guides, blog and products** (`tools.site_search_content.search`): Keyword search over Klarframe product pages, guides (Ratgeber) and blog articles. Returns titles, URLs and a matching sentence. Covers topics such as AI phone assistants, meeting minutes, multilingual enquiries in Mallorca and Spain, hospitality, EU AI Act Article 50, GDPR and costs of AI models.
- **Free intro call slots** (`tools.site_get_intro_slots.get`): Free slots for a free 30-minute video intro call with the Klarframe founders (Monday to Friday afternoons, Madrid time). Returns ISO start times.

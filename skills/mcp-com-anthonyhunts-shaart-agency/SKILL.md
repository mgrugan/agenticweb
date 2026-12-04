# Anthony Hunt · SHAART Agency

Read-only pricing, services, contact and blog of a GoHighLevel and AI automation agency (PR)

Hosted MCP server `https://www.anthonyhunts.com/api/mcp`, listed in the official MCP registry as `com.anthonyhunts/shaart-agency`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.shaart_agency_get_pricing.get`): Public plans and add-ons with prices in USD (one-time and monthly), what each includes and excludes, and the page to buy it. Omit plan_id to get everything.
- **List services** (`tools.shaart_agency_list_services.get`): Services this business provides, each with a description and the URL of its page. Omit tag to get all.
- **Get contact options** (`tools.shaart_agency_get_contact_options.get`): Email, phone, WhatsApp and the booking link for a free 15-minute diagnostic call. Omit channel to get all.
- **List blog posts** (`tools.shaart_agency_list_posts.get`): Published blog posts about GoHighLevel, AI automation and marketing, newest first. Paginate with next_cursor.

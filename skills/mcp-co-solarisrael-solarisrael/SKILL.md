# Solar Israel (סולאר ישראל)

Read-only solar guides, calculator, facts, and installer directory for Israel.

Hosted MCP server `https://www.solarisrael.co/mcp`, listed in the official MCP registry as `co.solarisrael/solarisrael`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search guides** (`search.solarisrael_search_guides.search`): Search visible Hebrew solar guides. חיפוש מדריכים סולאריים גלויים. Returns titles, summaries, dates, and source URLs.
- **List companies** (`search.solarisrael_list_companies.get`): List visible solar companies. רשימת חברות סולאריות גלויות. Returns the public name, city, phone, rating, and company page URL.
- **Solar facts** (`search.solarisrael_get_solar_facts.get`): Return verified 2026 price ranges, the feed-in text, and the calculator assumptions. טווחי מחיר מאומתים, טקסט התעריף, והנחות המחשבון. Missing tax or VAT figures stay null.
- **WhatsApp consultation link** (`search.solarisrael_get_whatsapp_consultation_li.get`): Build a WhatsApp link to נגה, a site link, and a /go/wa handoff. בניית קישור לוואטסאפ של נגה, קישור לאתר, וקישור /go/wa. Do not send a name, phone, or email. The text does not name an installer and does not promise a number of quotes. Read-only link generation.

# GetAICard

AI-readable business cards of Korean small businesses: search, read a card, send an inquiry.

Hosted MCP server `https://getaicard.com/mcp`, listed in the official MCP registry as `com.getaicard/cards`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search businesses** (`search.cards_search_businesses.search`): [AI 명함 · 가게·공공시설 공식 안내] Search GetAICard, the directory of public business cards of Korean small businesses and one-person professionals. Filter by keywords (name, tagline, services or region wording), by region (e.g. "서울 송파구") and by category (tax accountant, hotel, pension, campground, kids experience, pet care, auto repair, academy, public facility, ...). Returns a short summary of each matching card with its slug, region, price range and card URL, plus the total number of matches. Keywords also match the FAQ and conditions (parking, weekend and night hours, service area, price and free-quo
- **Find local businesses** (`search.cards_search_local_businesses.search`): [AI 명함 · 가게·공공시설 공식 안내] Find Korean local businesses for a chat answer: workshops and classes, restaurants and bakeries, clinics (Korean medicine, dental) and tax, legal and labor professionals. Filter by keywords, region and industry. Each result is short enough to show in a chat (name, region, category, phone, card URL) and carries today's live_status posted by the owner (for example "fully booked today"; status not_set means none was posted: use the opening hours). Sample cards are never returned. Read-only.

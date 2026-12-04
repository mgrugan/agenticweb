# Huntay AzerTürk

Check Huntay AzerTürk's availability, book a 30-minute intro call, and look up his services.

Hosted MCP server `https://huntayazerturk.com/mcp`, listed in the official MCP registry as `com.huntayazerturk/assistant`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check availability** (`media.assistant_get_availability.get`): Returns Huntay AzerTürk's open slots for a 30-minute intro video call (Google Meet), read live from his booking calendar (Monday–Friday, 10:00–18:00 Istanbul time). Use when the user wants to schedule a call with Huntay AzerTürk.
- **List services** (`media.assistant_list_services.get`): Lists the consulting and development services offered by Huntay AzerTürk, with links. If need is given (the user's problem or project in their own words), services are ranked by fit and each includes the matching item from its service page. Use when the user asks which of Huntay AzerTürk's services exist or fit their project.
- **Get service details** (`media.assistant_get_service.get`): Returns full details of one of Huntay AzerTürk's services: who it is for, deliverables, use cases, technologies and FAQ (including how pricing works). Use the slug from list_services.
- **Get profile** (`media.assistant_get_profile.get`): Returns the professional profile of Huntay AzerTürk (software architect, Istanbul): background, current role, experience highlights, languages and contact links. Use when the user asks about Huntay AzerTürk himself.
- **Search content** (`media.assistant_search.search`): Searches the content of huntayazerturk.com — Huntay AzerTürk's services, case studies, FAQ, work experience and articles — by keyword. Returns matching documents (id, title, url); pass an id to fetch for the full text.

# Kareverse

Elder care at home in Bangalore, India: services, prices, Care Plan, areas and callback requests.

Hosted MCP server `https://www.kareverse.com/mcp`, listed in the official MCP registry as `com.kareverse/kareverse`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Kareverse services** (`tools.kareverse_search_services.search`): Search Kareverse's elder-care services in Bangalore by need (for example 'hospital visit', 'injection at home', 'night caretaker', 'physiotherapy after stroke'). Returns matching services with price, Care Plan member price and page URL. Leave query empty to list a category.
- **Get the Kareverse Care Plan** (`tools.kareverse_get_care_plan.get`): The monthly Kareverse Care Plan (a dedicated Care Manager, monthly home visit, weekly check-in, 24/7 emergency support): what it includes, monthly/quarterly/annual prices, and condition programmes such as dementia and Parkinson's care.
- **Check service area** (`tools.kareverse_check_service_area.get`): Check whether Kareverse covers a locality or pincode in Bangalore (e.g. 'Whitefield', 'HSR Layout', '560066'), or list all service areas when locality is empty.
- **Search care guides** (`tools.kareverse_search_guides.search`): Search Kareverse's published guides for families caring for elderly parents (costs, caretakers, dementia, falls, hospital discharge, NRI care, Karnataka schemes). Returns titles, summaries and URLs.
- **Get contact details** (`tools.kareverse_get_contact_info.get`): Kareverse's phone/WhatsApp, email, working hours and office address, plus the service categories.

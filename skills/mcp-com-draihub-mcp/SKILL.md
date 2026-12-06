# Dr. AI Hub

Find doctors in Egypt by city and specialty; condition and medicine pages in Arabic and English.

Hosted MCP server `https://draihub.com/mcp`, listed in the official MCP registry as `com.draihub/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find doctors in Egypt** (`search.mcp_search_doctors.search`): Search doctors listed on Dr. AI Hub (draihub.com) by specialty and/or city in Egypt. Returns name, specialty, city, clinic, address, fee in EGP, clinic hours, rating and the profile URL where a patient books for free. Arabic or English words both work (e.g. "dentist", "طب الأسنان", "Sohag", "سوهاج").
- **Medical specialties** (`search.mcp_list_specialties.get`): Every medical specialty a doctor can list under on Dr. AI Hub, in English and Arabic, with what each one treats.
- **Cities in Egypt** (`search.mcp_list_cities.get`): Egyptian cities that have a "best doctors" page on Dr. AI Hub, with English and Arabic names, governorate and page URL.
- **Find condition and medicine pages** (`search.mcp_search_health_topics.search`): Find Dr. AI Hub pages about a health condition or a medicine (including Egyptian brand names such as Panadol). Returns names and page URLs; use get_health_topic for the content.
- **About Dr. AI Hub and how doctors join** (`search.mcp_about_dr_ai_hub.get`): What Dr. AI Hub is, the main links for patients, and how a doctor lists themselves for free.

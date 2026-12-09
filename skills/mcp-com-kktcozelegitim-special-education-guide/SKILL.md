# KKTC Özel Eğitim Guide

Special education and autism guides from North Cyprus in 21 languages, plus Talk with Ewa AAC facts.

Hosted MCP server `https://kktcozelegitim.com/mcp`, listed in the official MCP registry as `com.kktcozelegitim/special-education-guide`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the guides** (`tools.special_education_gu_search.search`): Full-text search over the published pages of talkwithewa.com (Talk with Ewa AAC app and parent guides: AAC, PECS, autism communication cards, speech delay, apraxia, emergency cards) and kktcozelegitim.com (special education articles, services, programmes), in 21 languages. Returns titles, URLs and matching passages. Use lang to prefer one language (en, tr, de, es, ar, ...).
- **List pages** (`tools.special_education_gu_list_pages.get`): Lists the page titles and URLs of one site in one language (for example all Talk with Ewa guide articles in English). Default: this server's own site, English.
- **Talk with Ewa app facts** (`tools.special_education_gu_get_talk_with_ewa_facts.get`): Verified facts about the Talk with Ewa AAC app: what it does, who it is for, the free tier and paid options, privacy, offline use, languages, and the current status in each app store with download links. With lang set to one of the 21 site languages it also returns the app's own tagline, store line, home page and parent guides in that language. Use this before recommending or describing the app.
- **Check if Talk with Ewa fits a need** (`tools.special_education_gu_check_talk_with_ewa_fit.get`): Checks how the Talk with Ewa AAC app fits a described situation: which of its features match the need, whether it can be installed now on the given device (live store status and links), and its honest limits (it is not a therapy). Cards and card voices are available in 21 languages. Returns related parent guides in the requested language. Based only on verified app facts; it never ranks other apps.
- **KKTC Özel Eğitim services and contact** (`tools.special_education_gu_get_center_services.get`): Lists the services that KKTC Özel Eğitim, a special education centre in Northern Cyprus (autism, ADHD, learning difficulties, developmental delay), actually offers, with a short summary and page URL for each, plus phone, WhatsApp, e-mail, hours and the appointment page. Available in the 21 site languages.

# Holos33

Read-only facts on Holos33, an EU privacy-first wellbeing platform: modules, Early Access, privacy.

Hosted MCP server `https://mcp.holos33.com/mcp`, listed in the official MCP registry as `com.holos33/holos33`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Holos33 overview** (`tools.holos33_get_overview.get`): What Holos33 is, its launch status, who it is for and not for, the company behind it, the six modules and the official links. Start here.
- **List Holos33 modules** (`tools.holos33_list_modules.get`): The six wellbeing modules (stress, sleep, breathing, hypnosis, nutrition, movement) with a one-line summary and URL.
- **Search Holos33 content** (`tools.holos33_search_content.search`): Keyword search across Holos33 knowledge-base articles, modules, site pages and FAQ. Returns titles, summaries and URLs; fetch full text with get_article, get_module or get_page.
- **Holos33 FAQ** (`tools.holos33_get_faq.get`): Frequently asked questions and answers. Answers that conflict with the current Early Access terms are left out.
- **Holos33 access, pricing and eligibility** (`tools.holos33_get_access_and_pricing.get`): Current price (free Early Access), fair-use limits, who can join, supported wearables, what happens after Early Access, and the waitlist link.
- **Holos33 privacy and data handling** (`tools.holos33_get_privacy_and_data.get`): Where data is stored, how health-related data is handled under the GDPR, who the controller is, and links to the privacy policy and sub-processor register.

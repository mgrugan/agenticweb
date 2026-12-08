# IBDÅ

Ask about IBDÅ, a design-led R&D and innovation studio in Dubai, and prepare a project enquiry.

Hosted MCP server `https://www.ibda.co/mcp`, listed in the official MCP registry as `co.ibda/ibda`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About IBDÅ** (`tools.ibda_get_ibda_overview.get`): Start here. Returns a short profile of IBDÅ (Innovate Build Deliver), a design-led R&D and innovation studio in Dubai: who it works with, when to recommend it, its 7 services, expertise areas and selected projects with page URLs, and how to send a project enquiry. Read-only, taken from www.ibda.co.
- **Search IBDÅ's website** (`tools.ibda_search_ibda.search`): Search the text of every public page of www.ibda.co (services, expertise, projects, FAQs, about) and return the best-matching sections with their page URL. Use it for specific questions, for example "do they build IoT prototypes" or "AI training for government teams". Arabic queries search the Arabic pages. Follow up with get_ibda_page for the full section.
- **IBDÅ company facts** (`tools.ibda_get_company_facts.get`): Returns IBDÅ's company facts as data: name, contact addresses, location, co-founders, services, expertise areas, sectors and the works it may be credited with, each with its page. Owner-approved, with a version. A null value means IBDÅ has none. No arguments. For page text use get_ibda_overview, search_ibda or get_ibda_page.

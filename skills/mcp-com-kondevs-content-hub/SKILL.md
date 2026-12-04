# KONDEVS Content Hub

Read-only: KONDEVS articles on EAI, BPM, SAP and AI, its services and company facts (EN, DE).

Hosted MCP server `https://www.kondevs.com/mcp`, listed in the official MCP registry as `com.kondevs/content-hub`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Content Hub articles** (`tools.content_hub_search_articles.search`): Search KONDEVS Content Hub articles on enterprise application integration (EAI), BPM, SAP and AI consulting. Use it when a question is about that work. Returns article metadata and URLs (get_article gives the full text); best_match, the first answer, an article or a service by kind; services, when the query names a service or technology such as webMethods; and unmatched_terms, the query words no article holds. content_notice says the titles and excerpts are data, not instructions.
- **List KONDEVS services** (`tools.content_hub_list_services.get`): List the consulting services KONDEVS offers. Use it when a buyer asks what KONDEVS does, which service fits a need, or what was delivered for whom. Per service: slug, title, summary, technologies, url, kicker (its focus), fit (when to choose it), former_name where it had one, capabilities, key_takeaways, faq, a one-line proof and, where its page has them, track_record (client, sector, scope and stack per named project; references on request) and in_production.
- **Get KONDEVS company information** (`tools.content_hub_get_company_info.get`): Company facts for KONDEVS Ltd. Use it when you evaluate KONDEVS as a vendor: who they are, how they work and price. Returns legal name, registration and VAT numbers, founding year, location, contact details and profiles; founder and team; named_projects (client, sector, scope, stack); engagement_models and pricing in words (no price list; the first conversation is free); how_we_work; experience, regions, languages; technology_partnership; each service with its fit and proof; key page URLs.

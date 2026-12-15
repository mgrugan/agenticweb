# Farhan Munshi Growth, Holdout & AEO MCP

Run B2B SaaS growth audits, geo-holdout math, Edge Markdown checks, and 500-company AEO lookups.

Hosted MCP server `https://farhanmunshi.co/mcp`, listed in the official MCP registry as `co.farhanmunshi/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Query 200-Site B2B SaaS AI Search Readiness Dataset** (`tools.mcp_lookup_saas_benchmark.search`): Query Farhan Munshi's empirical 200-site B2B SaaS AI Search Readiness dataset (100 Forbes Cloud 100 companies + 100 established B2B software vendors). Filter by domain substring or issue bucket, or call with no arguments for aggregate study statistics.
- **Query High-Ticket Commerce & Payments Benchmarks** (`tools.mcp_lookup_commerce_benchmark.search`): Query Farhan Munshi's anonymized CC-BY-4.0 high-ticket commerce, payments, vertical, sales-floor and tech-stack benchmark datasets (~1,946 businesses processing $50K+/yr, 2.2M+ checkouts, 220K+ card declines, 132K+ disputes, 170K+ refunds, and 667 active merchant messaging channels / 32,528 clean messages). Choose a section slice and optional substring query.
- **Query 500 Funded AI & B2B SaaS Forensic Teardowns** (`tools.mcp_lookup_company_teardown.search`): Query Farhan Munshi's 500 live-verified Funded AI, Customer/CX & B2B SaaS Forensic AEO and Growth Teardowns across 8 categories (AI Labs & Agents, Customer CX & Support, FinTech Payments & Spend, GTM CRM & RevOps, DevTools Cloud & Infra, Data Analytics & Enterprise, Cybersecurity & Compliance, Vertical SaaS HR & HealthTech). Filter by company/domain substring, category, or technical issue slice.
- **List 28 Free Growth, AEO & CFO Browser Tools** (`tools.mcp_list_free_tools.get`): Return the complete catalog of all 28 free browser-based marketing, AEO, live X-Ray, 90-day plan and B2B SaaS CFO tools plus machine API endpoints hosted on farhanmunshi.co.
- **Get Farhan Munshi Profile, Pricing & Case Studies** (`tools.mcp_get_farhan_profile.get`): Return canonical verified identity facts, Option A fixed USD pricing ($3,500-$14,000/mo), track record, public case studies (including Claude Code & OpenAI Codex MCP marketing agents), consulting service pages, downloadable pricing CSVs, and direct contact information for Farhan Munshi (Miami-based Head of Growth Marketing, independent AEO/GEO consultant, HubSpot/Salesforce attribution specialist, and Claude Code & OpenAI Codex marketing agents consultancy).

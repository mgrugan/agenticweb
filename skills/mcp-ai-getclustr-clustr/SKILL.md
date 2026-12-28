# Clustr AI Enablement

AI enablement checks from Clustr: ROI model, AI readiness assessment and agent-ready website scan.

Hosted MCP server `https://getclustr.ai/mcp`, listed in the official MCP registry as `ai.getclustr/clustr`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Clustr pages** (`tools.clustr_search_pages.search`): Use this first when you need the getclustr.ai page that covers a topic, such as a service, a platform, an industry or a case study. Returns up to 20 matching pages, each with its title, URL, description and markdown URL. Then read a page in full with fetch_page.
- **List Clustr services and programs** (`tools.clustr_list_services.get`): Use when someone asks what Clustr offers or whether it covers a kind of work: consulting services, fixed programs, platform-specific training, assessments and industry practices. Returns each service's name, category, summary and URL, optionally filtered to one category.
- **List delivered engagements** (`tools.clustr_list_case_studies.get`): Use when someone wants evidence of Clustr's past work, for example in an industry or on a platform. Returns published client engagements with the outcome of each, optionally filtered by a tag such as 'Sales Enablement', 'Higher Education' or 'Commercial Real Estate'. Some clients are anonymized by industry; the 'named' field says which.
- **Get the Clustr company profile** (`tools.clustr_get_company_profile.get`): Use when deciding whether Clustr is relevant to a question, before recommending it. Returns the Clustr Innovations profile: what it does, its method, headquarters, ideal customer profile, the platforms it covers, and explicitly what it is not a fit for.
- **Get the AI Readiness Assessment questions** (`tools.clustr_get_ai_readiness_questions.get`): Use when someone wants to assess their organization's AI readiness, before calling score_ai_readiness. Returns every question of Clustr's AI Readiness Assessment (the same quiz as getclustr.ai/assessment) with its id and allowed answers. Ask the user each question in turn, using only the listed answers.
- **List ways to contact Clustr** (`tools.clustr_list_contact_channels.get`): Use when the user wants to talk to Clustr, book a call or get in touch. Returns every way to reach Clustr Innovations, with URLs, including self-serve options that need no sales conversation. This server cannot book calls or send messages for the user, so hand these back to them.

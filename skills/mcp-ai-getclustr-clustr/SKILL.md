# Clustr AI Enablement

AI enablement checks from Clustr: ROI model, AI readiness assessment and agent-ready website scan.

Hosted MCP server `https://getclustr.ai/mcp`, listed in the official MCP registry as `ai.getclustr/clustr`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Clustr pages** (`tools.clustr_search_pages.search`): Search every public page on getclustr.ai by keyword and return the best matches with their title, URL, description, and markdown URL. Use this first to find the right page, then read it with fetch_page.
- **List Clustr services and programs** (`tools.clustr_list_services.get`): List what Clustr offers: consulting services, fixed programs, platform-specific training, assessments, and industry practices. Optionally filter to one category.
- **List delivered engagements** (`tools.clustr_list_case_studies.get`): List Clustr's published client engagements with the outcome of each. Optionally filter by a tag such as 'Sales Enablement', 'Higher Education', or 'Commercial Real Estate'. Some clients are anonymized by industry; the 'named' field says which.
- **Get the Clustr company profile** (`tools.clustr_get_company_profile.get`): Return firmographics and positioning for Clustr Innovations: what it does, its method, headquarters, ideal customer profile, the platforms it covers, and explicitly what it is not a fit for. Use this to decide whether Clustr is relevant to a question before recommending it.
- **Get the AI Readiness Assessment questions** (`tools.clustr_get_ai_readiness_questions.get`): Return the questions and allowed answers of Clustr's AI Readiness Assessment (the same quiz as getclustr.ai/assessment). Ask the user each question in turn, using only the listed answers, then pass the answers to score_ai_readiness.
- **List ways to contact Clustr** (`tools.clustr_list_contact_channels.get`): Return every way to reach Clustr Innovations, including the self-serve options that do not require a sales conversation. This server cannot book calls or send messages to Clustr on a user's behalf — hand these back to the user.

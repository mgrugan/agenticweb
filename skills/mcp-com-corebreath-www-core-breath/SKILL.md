# Core Breath — Plant Medicine Journal, Book & Practices

Plant-medicine journal, the Advice of the Plants book, breathing practices, guides, FAQs.

Hosted MCP server `https://www.corebreath.com/mcp`, listed in the official MCP registry as `com.corebreath.www/core-breath`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Health Check** (`media.core_breath_health_check.get`): Lightweight liveness probe for the corebreath.com platform.
- **List Products** (`media.core_breath_list_products.get`): List the herbal extracts and services sold on teosharmony.com (linked from corebreath.com), each with use and price. Use this when someone asks about our herbal products or consultations. Use list_services instead when they ask which therapies or categories Core Breath offers, and use list_products when they ask what can actually be bought.
- **Get Retreat** (`media.core_breath_get_retreat.get`): Details of the upcoming retreat (duration, place, what's included, note) and the retreat schedule. Use this when someone asks about the retreat or its dates.
- **List Services** (`media.core_breath_list_services.get`): List the services offered, grouped by category (Body, Mind and emotion, Breath and movement). Use this when someone asks which therapies Core Breath provides. Use list_products instead when they ask about purchasable items or priced sessions (herbs, consultations) on teosharmony.com.
- **List Guides** (`media.core_breath_list_guides.get`): List the free guides (preparation, breathwork, integration) with their key points. Use this when someone asks for short, step-by-step guidance or practices. Use list_journal instead when they want full editorial articles, and use get_guide when they want one specific guide's complete steps.
- **List FAQs** (`media.core_breath_list_faqs.get`): List the frequently asked questions and answers. Use this when someone asks a general question about the retreats or process.

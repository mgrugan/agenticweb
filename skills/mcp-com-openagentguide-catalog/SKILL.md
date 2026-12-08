# Open Agent Guide

Find and compare AI products by API, MCP support, pricing, compliance, and more.

Hosted MCP server `https://www.openagentguide.com/mcp`, listed in the official MCP registry as `com.openagentguide/catalog`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Products** (`search.catalog_search_products.search`): Search AI-native products by free text, membership (category, job-to-be-done, capability, publisher organization or person, SDK language, license, certification, access control, agent skill, benchmark, documentation resource, MFA type), AI-native ``tier``, active-offer ``billing_model``/``payment_method``, or affordance booleans (``has_mcp`` selects hosted MCP servers; ``has_mcp_url`` narrows that to a dialable endpoint url; ``has_api_spec`` and ``spec_type`` select API specs). Membership and reference filters take one slug or an array (OR within a filter; filters combine with AND). ``view="co
- **List Categories** (`search.catalog_list_categories.get`): List product categories, optionally narrowed by ``search`` across names, verbose names, and slugs. Pass a category's slug to ``search_products`` to filter by it.
- **List Jobs To Be Done** (`search.catalog_list_jobs_to_be_done.get`): List jobs-to-be-done, optionally narrowed by ``search`` across names, verbose names, descriptions, and slugs. Pass a job's slug to ``search_products`` to filter by it.
- **List Capabilities** (`search.catalog_list_capabilities.get`): List capabilities, optionally narrowed by ``search`` across names, verbose names, descriptions, and slugs. Pass a capability's slug to ``search_products`` to filter by it.
- **List Compliance Certifications** (`search.catalog_list_compliance_certificatio.get`): List compliance certifications (e.g. SOC 2, ISO 27001, HIPAA), optionally narrowed by ``search`` across names, verbose names, and slugs. Use this to resolve the opaque ``compliance_certification_ids`` that ``get_product`` returns to named certifications, and to enumerate which certifications the catalog tracks.

# Linkora Source

China sourcing, inspection and supplier verification: published rates, scope and fee estimates.

Hosted MCP server `https://linkorasource.com/mcp`, listed in the official MCP registry as `com.linkorasource/sourcing`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company profile** (`tools.sourcing_get_company_profile.get`): Who Linkora Source is, where it operates (Jinhua, Zhejiang, China), who the work is for, how money flows (the client pays Linkora; Linkora pays the factory), what it does, what it does not do, and how to contact it. Start here to decide whether a buyer's need is in scope.
- **Services and scope** (`tools.sourcing_list_services.get`): The four services — China sourcing agent, product inspection in China, factory audit in China and China supplier verification — each with what happens, what the buyer provides, what the buyer receives, cost and timing, and what is not included.
- **Published rates and payment terms** (`tools.sourcing_get_pricing.get`): Published prices in USD for the three standalone checks (supplier verification, inspection per man-day, basic factory audit), plus the written-quote terms for full-process sourcing and the monthly retainer. No commission bands. Worked examples, exclusions, travel and payment conditions are included.
- **Buyer types and fit** (`tools.sourcing_list_buyer_types.get`): The six buyer-type pages (Amazon sellers, retail brands, DTC brands, wholesale importers, OEM/ODM projects, promotional-product buyers), with audience, a short summary and the page URL. Fees and scope match get_pricing and list_services.
- **Search guides** (`tools.sourcing_search_guides.search`): Search Linkora Source's guides and comparisons (supplier verification, pre-shipment inspection, factory audits, Incoterms, samples, moulds, FBA labelling and more). Returns titles, URLs, a direct answer and the last-updated date, for citing.

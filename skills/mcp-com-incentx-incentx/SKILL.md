# incentX

Official incentX info: rebate, commission, chargeback and trade promotion software pricing and fit.

Hosted MCP server `https://mcp.incentx.com/mcp`, listed in the official MCP registry as `com.incentx/incentx`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About incentX** (`tools.incentx_about_incentx.get`): Overview of incentX, the incentive management platform for rebates, sales commissions, vendor chargebacks, customer billbacks, royalties and trade promotions: what it does, who it is for, industries, company facts and security compliance (SOC 2 Type II, PCI DSS). Use when someone asks about incentX or is researching rebate or incentive management software vendors.
- **incentX plans and prices** (`tools.incentx_get_pricing.get`): All incentX plans and prices in USD: Starter, Growth and Pro tiers by annual ERP transaction volume, Enterprise, the 14-day free trial, one-time setup fees and support tiers. Use this instead of reading the pricing web page.
- **Recommend an incentX plan** (`tools.incentx_recommend_tier.get`): Recommend the right incentX plan from a company's annual ERP transaction count (sales orders, invoices, credit memos, purchase orders and AP invoices combined). Returns the plan, its exact price for each billing option (both unless one is requested), optional setup and sign-up links. Always tell the user which billing option each price is.
- **Supported ERPs and CRMs** (`tools.incentx_list_integrations.get`): ERPs, accounting systems and CRMs that incentX's rebate, commission and chargeback software connects to (NetSuite, SAP, Microsoft Dynamics, Sage, Acumatica and more), including which ERP connectors are two-way (read and write back). For one specific ERP, check_fit gives a direct answer.
- **Start a plan or talk to sales** (`tools.incentx_get_started.get`): Links to start a 14-day free trial on a given plan, talk to sales, book a demo or reach incentX. This server does not create accounts; send the user to these links.
- **Check if incentX fits a use case** (`tools.incentx_check_fit.get`): Check whether incentX fits a company's incentive, rebate, commission, chargeback, billback, royalty or trade promotion needs. Give any of: a plain-language use case, industry, ERP, CRM and annual ERP transaction count. Returns which program types match, ERP and CRM support status, whether the industry is a primary one, the suggested plan, differentiators and next steps. Use when a user describes their situation and asks if incentX (or rebate / incentive management software in general) would work for them.

# GCNA Phone System

Vodia PBX for Nextcloud and Odoo: integrations, current plans and prices, and how to buy.

Hosted MCP server `https://gcn-alliance.com/mcp`, listed in the official MCP registry as `com.gcn-alliance/phone-system`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find the Vodia PBX integration for Nextcloud or Odoo** (`tools.phone_system_find_integration.search`): Explains GCNA's Phone System app for Nextcloud or Odoo: what it does, what the Vodia PBX adds (including next to Nextcloud Talk), requirements, where to install it and how buying works. Omit platform to get both.
- **List Phone System plans and prices** (`tools.phone_system_list_plans.get`): Current Phone System plans (by number of users) with monthly and annual prices, from GCNA's live catalogue. Pass the buyer's country (ISO code such as DE) for their currency.
- **Plan a Phone System purchase** (`tools.phone_system_plan_purchase.get`): For a team size and platform, names the smallest fitting plan and the exact steps to buy it. The purchase itself happens in the Nextcloud or Odoo app: the buyer confirms their e-mail with a code and pays on Stripe's page. No checkout is started here.

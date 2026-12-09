# AccountKit

Practice software for Xero accounting firms: pricing, tools and how to trial or book a demo.

Hosted MCP server `https://www.account-kit.com/mcp`, listed in the official MCP registry as `com.account-kit.www/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About AccountKit** (`media.mcp_get_overview.get`): What AccountKit is, which accounting practices it suits and does not suit, its integrations, and the links to price, trial, book a demo or contact the team.
- **AccountKit pricing by region** (`media.mcp_get_pricing.get`): Published monthly prices for the Compliance, Professional and Practice plans in one region: au (AUD, ex GST), uk (GBP), nz (NZD) or row (USD, rest of world). Includes users, connections and onboarding fees.
- **List AccountKit tools** (`media.mcp_list_tools.get`): Every AccountKit tool (Division 7A, inter-entity loans, equipment finance, workflow, registers, calculators) with category, plan note and page URL. Optionally filter by category.
- **How to trial, book a demo or contact AccountKit** (`media.mcp_get_contact_options.get`): The free-trial sign-up link, the demo booking page, the contact email and the Help Centre for existing customers. The person completes each step themselves.

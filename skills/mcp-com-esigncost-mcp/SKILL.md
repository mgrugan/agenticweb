# ESignCost MCP Server

Calculate DocuSign 100-envelope overage fees and compare real 3-year team costs across signNow.

Hosted MCP server `https://esigncost.com/mcp`, listed in the official MCP registry as `com.esigncost/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_esignature_plans_dataset** (`tools.mcp_list_esignature_plans_datase.get`): Return the verified 14-plan eSignature pricing, envelope cap, overage rate, and honest trade-off specification table across 8 major providers.
- **ESignCost Overview & Reference Guides** (`tools.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for ESignCost (esigncost.com). Read-only.

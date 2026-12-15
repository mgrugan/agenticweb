# ESP Cost Pricing Calculator

Verified USD prices for Klaviyo, Mailchimp, Omnisend, Brevo, MailerLite, ActiveCampaign, and Kit.

Hosted MCP server `https://espcost.com/api/mcp`, listed in the official MCP registry as `com.espcost/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate email marketing cost** (`tools.mcp_calculate_email_marketing_co.get`): Sorted USD quotes for the email platforms that match the contact count, send rate, scenario, and Shopify filter.
- **Compare email providers** (`tools.mcp_compare_email_providers.get`): Side-by-side USD quotes for two platforms, the cheaper platform id, the price gap, billing rules, and a comparison URL.
- **Get provider pricing details** (`tools.mcp_get_provider_pricing_details.get`): Billing rules and a USD quote for every published plan on one platform at the requested volume.

# Listing Desk

Self-serve product-compliance monitoring for Amazon sellers and e-commerce brands.

Hosted MCP server `https://getlistingdesk.com/api/mcp`, listed in the official MCP registry as `com.getlistingdesk/listing-desk`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`shopping.listing_desk_get_pricing.get`): Get pricing summary and pricing page URL for Listing Desk
- **Get sample** (`shopping.listing_desk_get_sample.get`): Get free sample/checker link for Listing Desk
- **Run check** (`shopping.listing_desk_run_check.get`): Search published Listing Desk pages by keyword, or get the free checker link.
- **Get checkout** (`shopping.listing_desk_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`shopping.listing_desk_get_analytics.get`): Public catalog analytics: Published Listing Desk pages catalog (30 live files).

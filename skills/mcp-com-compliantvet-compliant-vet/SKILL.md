# Compliant Vet

Compliance desk reference for independent veterinary practices: DEA, OSHA, inspections.

Hosted MCP server `https://compliantvet.com/api/mcp`, listed in the official MCP registry as `com.compliantvet/compliant-vet`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.compliant_vet_get_pricing.get`): Get pricing summary and pricing page URL for Compliant Vet
- **Get sample** (`tools.compliant_vet_get_sample.get`): Get free sample/checker link for Compliant Vet
- **Run check** (`tools.compliant_vet_run_check.get`): Search published Compliant Vet pages by keyword, or get the free checker link.
- **Get checkout** (`tools.compliant_vet_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions if checkout is open; otherwise waitlist. Free checker stays free.
- **Get analytics** (`tools.compliant_vet_get_analytics.get`): Public catalog analytics: Published Compliant Vet pages catalog (23 live files).

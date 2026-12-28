# Bedrock Proof

Vendor COI tracking and expiry alerts for property managers.

Hosted MCP server `https://bedrockproof.com/api/mcp`, listed in the official MCP registry as `com.bedrockproof/bedrock-proof`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pricing** (`tools.bedrock_proof_get_pricing.get`): Get pricing summary and pricing page URL for Bedrock Proof
- **Get sample** (`tools.bedrock_proof_get_sample.get`): Get free sample/checker link for Bedrock Proof
- **Run check** (`tools.bedrock_proof_run_check.get`): Score vendor COI readiness from vendor count and certificates on file.
- **Get checkout** (`tools.bedrock_proof_get_checkout.get`): Get Stripe checkout links for paid reports/subscriptions. Free checker stays free.
- **Get analytics** (`tools.bedrock_proof_get_analytics.get`): Public catalog analytics: Public pricing tiers and checker catalog.

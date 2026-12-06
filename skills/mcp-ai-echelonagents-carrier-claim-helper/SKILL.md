# Carrier Claim Helper

Check if a lost or damaged package claim may qualify: deadline, evidence, and draft text.

Hosted MCP server `https://carrier-claims.echelonagents.ai/mcp`, listed in the official MCP registry as `ai.echelonagents/carrier-claim-helper`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List carriers** (`tools.carrier_claim_helper_list_carriers.get`): Lists the supported carriers (UPS, FedEx, USPS, DHL Express (US)) and the issue types each supports. Each issue's eligible is true, false, "conditional" or null. Read-only; no carrier is contacted.
- **Check claim eligibility** (`tools.carrier_claim_helper_check_claim_eligibility.get`): Checks whether a shipping claim can still be filed. Given a carrier, an issue and optional ship or delivery date, returns eligibility, the computed filing deadline and days left, the earliest filing date if any, the default liability, the carrier's claim page and dated sources. Optional filer (shipper, recipient or other) adds whether that party may file. Informational only; do not include names, contact details, addresses or tracking numbers.
- **Evidence checklist** (`tools.carrier_claim_helper_evidence_checklist.get`): Returns the documents and evidence usually needed for a carrier and issue type, with dated sources. Informational only.
- **Draft claim text** (`tools.carrier_claim_helper_draft_claim_text.get`): Returns a claim letter template for a carrier and issue type with placeholders such as [TRACKING NUMBER] and [YOUR NAME]. It accepts no name, email, phone, address or tracking number; the user fills those in themselves.

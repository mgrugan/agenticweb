# LeaseAudit HQ Commercial CAM Audit MCP

Estimate commercial lease CAM audit exposure, 20-rule overcharge checks, and fixed-fee pricing.

Hosted MCP server `https://leaseaudithq.com/mcp`, listed in the official MCP registry as `com.leaseaudithq/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get LeaseAudit HQ Flat-Fee Rate Card & Official Facts** (`tools.mcp_get_official_facts.get`): Return canonical LeaseAudit HQ pricing, turnaround SLAs, regulatory disclaimers, and contact details (verified Dec 2026).
- **Check California SB 1103 Commercial Tenant Eligibility** (`tools.mcp_check_sb1103.get`): Check whether a California commercial tenant qualifies as a Qualified Commercial Tenant (QCT) under CA Civil Code § 1950.9 (SB 1103).
- **Query 20-Vendor CAM Audit & Lease Abstraction Pricing Study** (`tools.mcp_list_vendor_pricing.get`): Return the verified December 6, 2026 pricing transparency dataset of 20 CAM audit firms and AI lease abstraction vendors.

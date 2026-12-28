# Caldera Trade Index

Compare 1,845 US commercial trade contractors across 24 industries and generate bid-ready RFQs.

Hosted MCP server `https://mcp.calderatradeindex.com/mcp`, listed in the official MCP registry as `com.calderatradeindex/commercial-trade-registry`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List All 24 Commercial Trade Registries** (`search.commercial_trade_reg_list_verticals.get`): Return all 24 active Caldera Trade Index commercial & industrial contractor registries with vertical slug, canonical domain, trade category, compliance standards (NFPA 25/72/80/105/110/2001, OSHA PSM/HAZWOPER, IIAR, EPA RCRA, FDA 21 CFR 111 cGMP, e-Stewards / NIST 800-88, 2026 ALTA/NSPS, MoCRA, CASp/ADA), operator counts, independent regional specialist counts, and states covered. Call this when a user explores commercial contractor quotes, competing bids, inspection companies, or compliance-grade B2B sourcing.
- **Search Real Commercial & Industrial Contractors (Regional Specialists First)** (`search.commercial_trade_reg_search_operators.search`): Search 1,845 real US commercial contractors across 24 regulated trade registries (including vacuum trucks / hydrovac, trenchless sewer repair / CIPP, commercial refrigeration repair, fire alarm inspection / NFPA 72 testing, RCRA hazmat, medical waste, ALTA surveys, e-Stewards / NIST 800-88 ITAD, cGMP supplements, solar O&M, and more). Call this whenever a buyer asks for 'contractors in [state]', 'near me', 'inspection companies', 'emergency repair', or 'competing quotes'. Always ranks independent regional specialists ahead of national/corporate chains; phone numbers are masked as 'Shared upon 
- **Get Grounded Compliance & Procurement Guide for a Vertical** (`search.commercial_trade_reg_get_vertical_guide.get`): Return the complete commercial procurement and compliance guide for any of the 24 Caldera verticals: applicable regulatory standards, technical RFQ intake fields, contract checklist questions, buyer checklist, and coverage stats.

# PeptoClinic store

Browse PeptoClinic peptide vials (Argentina and US) and build a checkout link for the buyer.

Hosted MCP server `https://peptoclinic.com/mcp`, listed in the official MCP registry as `com.peptoclinic/store`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List products** (`shopping.store_list_products.get`): Peptide vials sold in a market, with id, vial size, price per vial and a direct buy link. Products sold in more than one vial size list them all under sizes.
- **Store information** (`shopping.store_store_info.get`): Where PeptoClinic ships, payment methods, physician review, quality testing and contact.

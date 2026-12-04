# The Don of Debt portfolio tools

Free checklists, diligence and judgment-interest tools for charged-off debt. Aggregate inputs only.

Hosted MCP server `https://donofdebt.com/mcp`, listed in the official MCP registry as `com.donofdebt/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Sale readiness check (sellers)** (`tools.mcp_sale_readiness_check.get`): [lenders] For lenders and creditors preparing to sell charged-off accounts. Answer yes/no/unknown for each preparation item; returns a stage-by-stage checklist, the top gaps to fix first, and links to the matching Don of Debt guides. Process readiness only, not a valuation. Aggregate answers only; no account data.
- **Chain-of-title checklist** (`tools.mcp_chain_of_title_checklist.get`): [lenders] Checklist for tracing charged-off accounts from the originator through each transfer to the current seller. Answer yes/no/unknown per item and give the number of known transfers; returns status, open questions, and the Don of Debt chain-of-title guide. A document-consistency review, not a legal conclusion.
- **Forward flow vs one-time (spot) sale explainer** (`tools.mcp_forward_flow_vs_spot.get`): [lenders] Explains the two common sale structures for charged-off portfolios: a one-time (spot) sale and a forward-flow agreement, with seller and buyer considerations and the OCC Bulletin 2014-37 context. Educational only.
- **Placement readiness check (agencies and creditors)** (`tools.mcp_placement_readiness_check.get`): [agencies] For collection agencies receiving placements, or creditors placing accounts with an agency. Answer yes/no/unknown per item (agreement, authority, validation-information fields, scrubs, SOL review, licensing, data security, complaints, remittance). Returns a checklist with primary-source links. Licensing items link to regulators only and never conclude whether a license is required.
- **State judgment facts** (`tools.mcp_judgment_state_facts.get`): [agencies] For one state (or DC): judgment life and renewal, post-judgment interest rule, assignment-of-judgment filing, and licensing notes — each with a verified/unverified flag, source URL, and check date. Unverified items are leads for counsel, not conclusions.
- **State regulator and licensing sources** (`tools.mcp_state_regulator_sources.get`): [agencies] Links to the regulator, NMLS, and federal sources to check before collecting or buying debt in a state, plus the state's research note with its verified flag. Gives links only and never concludes whether a license is required.

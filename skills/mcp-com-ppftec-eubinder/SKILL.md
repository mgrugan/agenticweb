# EuBinder – EU rules for online shops

EU rules for online shops: obligations checklist, packaging registers, GPSR and accessibility drafts

Hosted MCP server `https://eubinder.ppftec.com/mcp`, listed in the official MCP registry as `com.ppftec/eubinder`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List markets and product categories** (`tools.eubinder_list_markets_and_categories.get`): Which EU countries, product categories (for example toys, cosmetics, electronics, textiles, food) and packaging register countries EuBinder covers, plus every rule_id with its title: the values that eu_obligations_checklist, explain_obligation and epr_packaging_register_lookup accept, and the optional business questions with their answer types. It lists values only; it does not work out which rules apply to a shop.

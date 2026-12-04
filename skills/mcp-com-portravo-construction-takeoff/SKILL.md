# Portravo Construction Takeoff

Preflight approved takeoffs with existing credits; review source gaps and export reviewed estimates.

Hosted MCP server `https://portravo.com/mcp`, listed in the official MCP registry as `com.portravo/construction-takeoff`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explore a public sample takeoff** (`tools.construction_takeoff_explore_sample_takeoff.get`): Explore a recorded electrical takeoff from the openly licensed American Farmhouse drawings. Returns quantities, links to marked sheets, review notes and the public workbook. Use for a sample or a demonstration. No account or credits required.
- **Check trade availability and existing credits** (`tools.construction_takeoff_preflight_takeoff.get`): Before creating or starting a takeoff, inspect current automatic/team-assisted trades, the exact existing-credit requirement, balance, upload limits, published prices and review link. Supply either project_id or proposed trades, or neither to discover availability. Works before account linking without project_id: trades, credit rule and prices only, with existingCreditsAvailable null and accountLinked false. Published prices: $75 per trade on one project, $149 for the whole job, or plan takeoffs (one per trade, three for the whole job). Does not reserve credits, start work, buy anything or bil
- **Supported pricing markets** (`tools.construction_takeoff_list_pricing_markets.get`): List the regional construction pricing markets supported by Portravo. The returned markets are the accepted metro_code values for create_project. Works before account linking (the standard markets by code, name and state, marked accountLinked false; a linked account also sees local markets and cost indexes).

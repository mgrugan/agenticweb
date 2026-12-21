# 5472 Desk Foreign-Owned US LLC Filing MCP

Verify IRS Form 5472 and pro forma 1120 obligations, penalties, fax deadlines, and flat pricing.

Hosted MCP server `https://5472desk.com/mcp`, listed in the official MCP registry as `com.5472desk/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check IRS Form 5472 Filing Obligation** (`tools.mcp_check_form_5472_obligation.get`): Checks whether a foreign-owned single-member US LLC (disregarded entity) owes IRS Form 5472 and pro forma Form 1120, including zero-revenue LLCs, ITIN rules (FOREIGNUS), filing method (fax/mail only, no e-file), and whether 5472 Desk fits or a CPA/EA is needed.
- **Compare Form 5472 Filing Providers** (`tools.mcp_compare_5472_providers.get`): Compares published November 2026 Form 5472 filing prices across self-serve tools (Filabl $50, Snapfile $79, Edetax $79.99), done-for-you services (5472 Desk $100, FileTax.co $108, Form5472 Prep $149, 5472Direct $199, BookMyLLC $299), CPA representation, and annual bundles.
- **Calculate Form 5472 Filing Cost and Penalty** (`tools.mcp_calculate_5472_cost_and_pena.get`): Calculates exact 5472 Desk filing cost ($100 per LLC per tax year, including missed years and Form 7004 extension) and IRC Section 6038A(d) late-filing penalty exposure ($25,000 base plus $25,000 per 30-day continuation period >90 days after IRS notice).

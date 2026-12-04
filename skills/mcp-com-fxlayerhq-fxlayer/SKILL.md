# FxLayer

Indian FEMA compliance: RBI purpose codes, EDPMS / IDPMS, Form 145 / 146 and export deadlines

Hosted MCP server `https://fxlayerhq.com/mcp`, listed in the official MCP registry as `com.fxlayerhq/fxlayer`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search FxLayer's guides and purpose codes** (`tools.fxlayer_search.search`): Search FxLayer's compliance guides and the RBI purpose-code reference with plain words (for example 'EDPMS entry not closed', 'Form 145 Part C', 'software export purpose code'). Returns ids for `fetch`.
- **Find the RBI purpose code for a payment** (`tools.fxlayer_find_purpose_codes.search`): RBI purpose codes that fit a payment or receipt described in plain words, best first, each with its bank form (Form A1 / A2), Form 145 / 146, income-tax nature, GST and reporting.
- **Recent RBI, FEMA and tax changes** (`tools.fxlayer_regulatory_updates.get`): The RBI / FEMA / income-tax / GST changes FxLayer follows: the rule, when it takes effect, its source and what changed in FxLayer. Newest first.
- **About FxLayer** (`tools.fxlayer_about_fxlayer.get`): What FxLayer is, its modules, plans with starting prices, and where to sign up or read more.

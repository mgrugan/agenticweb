# Heffl Free Tools

Free email verification, business calculators, UAE estimates and drafts. No API key.

Hosted MCP server `https://api.heffl.com/api/public-tools/mcp`, listed in the official MCP registry as `com.heffl/free-tools`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Photography pricing** (`developer.free_tools_photography_pricing.get`): Calculate session price, costs, profit and per-photo price. Margin is a percentage of selling price; currency-neutral, no conversion. Free, no authentication required. Rate limited.
- **Coaching agreement template** (`developer.free_tools_coaching_agreement.get`): Generate the website's coaching agreement as plain text. Missing text fields use placeholders. Draft only; legal review may be needed. Free, no authentication required. Rate limited.
- **Retainer agreement template** (`developer.free_tools_retainer_agreement.get`): Generate the website's monthly retainer agreement as plain text. Missing text fields use placeholders. Draft only; legal review may be needed. Free, no authentication required. Rate limited.
- **UAE VAT estimate** (`developer.free_tools_uae_vat.get`): Estimate standard 5% UAE VAT in AED, inclusive or exclusive. Does not classify exempt or zero-rated supplies. Free, no authentication required. Rate limited.
- **UAE corporate tax estimate** (`developer.free_tools_uae_corporate_tax.get`): Estimate standard UAE corporate tax on already-adjusted taxable income in AED: 0% up to 375000 and 9% above. Does not determine deductions, free-zone rules, relief or multinational minimum tax. Free, no authentication required. Rate limited.

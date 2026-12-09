# Arc & Ledger Tax Reference

Read-only US tax reference for notices, deadlines, filing screens, and clearly labeled estimates.

Hosted MCP server `https://mcp.arcandledger.com/directory/mcp`, listed in the official MCP registry as `com.arcandledger/tax-tools`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **US filing deadlines for founders** (`tools.tax_tools_deadline_calendar.get`): Use to return common federal filing and payment dates for a selected filer or entity type. The user must verify the date for weekends, holidays, extensions, fiscal years, and special facts.
- **Check US withholding and treaty rates (W-8BEN)** (`tools.tax_tools_check_treaty_withholding.get`): Use to explain general US withholding rules, documentation, and supported US-Turkey treaty rates for a payment category. Treaty eligibility and source rules depend on the full facts.
- **Screen an ITIN reason and application path** (`tools.tax_tools_check_itin_eligibility.get`): Use to screen general ITIN reason categories, whether a return is commonly attached, and supporting-document requirements. Never request or process an actual ITIN, passport, or identity document.
- **Check Form 5472 obligation** (`tools.tax_tools_check_5472_obligation.get`): Use to screen common Form 5472 triggers for a foreign-owned US disregarded entity or corporation. The result is a general filing screen and does not prepare or file the form.
- **Estimate accountable-plan reimbursements** (`tools.tax_tools_estimate_accountable_plan.get`): Use to estimate potentially reimbursable business expenses under an accountable-plan scenario, including the split 2026 business-mileage rates. The result does not establish a plan or determine substantiation.

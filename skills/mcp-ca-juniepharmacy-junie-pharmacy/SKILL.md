# Junie Pharmacy

The AI front door to your pharmacy in Canada. Transfers, refills, the cost model, and the waitlist.

Hosted MCP server `https://juniepharmacy.ca/mcp`, listed in the official MCP registry as `ca.juniepharmacy/junie-pharmacy`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Junie Pharmacy overview** (`tools.junie_pharmacy_get_overview.get`): Use this when someone asks what Junie Pharmacy is, whether it is open, what the AI pharmacy or AI front door idea means, or wants the big picture before anything else.
- **Check province availability** (`tools.junie_pharmacy_check_province_availability.get`): Use this when someone asks whether Junie Pharmacy will be available where they live in Canada.
- **How transfers work** (`tools.junie_pharmacy_explain_transfers.get`): Use this when someone asks how moving a prescription to Junie works, what it costs, or how leaving works. This server holds no member data: if someone asks about their own transfer, give the general flow here and point them to their Junie account for the personal side (see explain_membership).
- **How refills work** (`tools.junie_pharmacy_explain_refills.get`): Use this when someone asks how refills, reminders, or renewals will work at Junie. This server holds no member data: if someone asks about their own refills, give the general answer here and point them to their Junie account, where their own refill state lives (see explain_membership).
- **How Junie makes money and what things cost** (`tools.junie_pharmacy_explain_cost_model.get`): Use this when someone asks what Junie costs, how Junie makes money, or what a medication will cost. Never quote a per-drug price; this tool explains the model and the confirmed totals flow. This server holds no member data: someone asking what their own medication will cost gets the model here, and their own confirmed totals inside their Junie account (see explain_membership).
- **Junie membership: Plus and Family** (`tools.junie_pharmacy_explain_membership.get`): Use this when someone asks about Junie membership, Junie Plus, Junie Family, what the paid plans unlock, or what stays free. Also use it when someone asks about their own refills, their own costs, or their own record: this server holds no member data, and the personal side lives inside the member's Junie account. This tool explains what the free account covers and what Plus and Family unlock there.

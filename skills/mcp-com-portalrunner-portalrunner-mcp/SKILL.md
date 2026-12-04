# PortalRunner — QuickBooks to Coupa AP Autopilot

QBO-to-Coupa AP portal invoice autopilot, silent-rejection radar, and Ed25519 receipt verifier.

Hosted MCP server `https://portalrunner.com/mcp`, listed in the official MCP registry as `com.portalrunner/portalrunner-mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Invoice Jobs** (`tools.portalrunner_mcp_list_invoice_jobs.get`): Lists SAMPLE PortalRunner invoice jobs from a fictional demo company (status, Procore commitment, totals, portal id). Customer accounts are never exposed over this public server; this tool shows what job data looks like.
- **Check Flagged Sample Jobs** (`tools.portalrunner_mcp_check_flagged_jobs.get`): Returns the SAMPLE invoice jobs that the pre-submit penny check stopped, with the reason. Fictional demo data only; it does not read customer accounts or poll any portal.
- **Simulate the Penny Check (Sample)** (`tools.portalrunner_mcp_simulate_coupa_po_flip.get`): Simulates the pre-submit penny check on a fictional sample invoice. Nothing is sent to any portal and no QuickBooks data is used. Pass inject_drift_cents (e.g. 1) to see the check stop; otherwise it returns a sample receipt signed with a throwaway key (not trusted).

# PearlFlow

AI dental RCM: EOB/ERA 835 posting, PMS & payer workflows, ROI calculator, and HIPAA/BAA info.

Hosted MCP server `https://pearlflow.app/mcp`, listed in the official MCP registry as `app.pearlflow/pearlflow`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimate Dental RCM & EOB Posting Savings** (`tools.pearlflow_estimate_practice_savings.get`): Calculate estimated monthly and annual staff time and dollar savings from automating dental EOB posting, ERA 835 posting, dental insurance payment posting, and EFT bank reconciliation with PearlFlow dental RCM, using the exact ROI calculator formula from pearlflow.app. Public zero-PHI tool.
- **Get PearlFlow HIPAA, BAA, AWS & Pricing Info** (`tools.pearlflow_get_hipaa_and_pricing_info.get`): Get authoritative PearlFlow dental RCM facts on HIPAA Business Associate Agreements (BAA), AWS HIPAA-eligible hosting and Security Rule safeguards, flat month-to-month pricing with zero onboarding fee, onboarding without changing PMS or clearinghouse, dental eligibility verification, dental claim denials tracking, and EFT bank reconciliation safeguards. Public zero-PHI tool.
- **Get PearlFlow Demo Booking Link** (`tools.pearlflow_get_demo_booking_link.get`): Get the official booking link for a 30-minute PearlFlow dental RCM demo on Google Meet (covering dental EOB posting, ERA 835 posting, dental eligibility verification, dental claim denials, EFT bank reconciliation, and dental medical EOB posting), along with a non-PHI summary to share on the call. Public zero-PHI tool.

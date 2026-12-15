# RenewalDigest — Whop Failed-Renewal & Discord Digest MCP

Free remote MCP for Whop 5-day failed-renewal Discord digests, churn ROI, and webhook SSRF checks.

Hosted MCP server `https://whop-renewal-digest.listingrail.com/mcp`, listed in the official MCP registry as `com.listingrail.whop-renewal-digest/whop-renewal-digest`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Preview 08:00 UTC Whop Discord renewal digest embed** (`tools.whop_renewal_digest_preview_renewal_digest.get`): Build a real RenewalDigest Discord webhook embed payload and structured triage summary for Whop failed renewals (5-day retry window) and recent cancellations. Supports preset Whop community niches (trading, sports_betting, coaching, ecommerce, saas) or custom failed renewal rows. Sanitizes member handles so email/phone PII is never emitted. Free, no API key required.
- **Calculate Whop involuntary churn exposure and payback ROI** (`tools.whop_renewal_digest_calculate_churn_recovery_roi.get`): Estimate monthly recurring revenue exposed to failed card renewals inside Whop's 5-day retry window, projected MRR saved by daily Discord staff triage, 1-saved-member payback ratio, and side-by-side annual cost comparison against Zapier Pro ($29.99/mo), Save Queue ($29/mo), and EmailSync ($29.95/mo+). Free, no API key required.
- **Get RenewalDigest pricing, exact 5 Whop scopes, and competitor comparison** (`tools.whop_renewal_digest_get_plans_scopes_and_compari.get`): Return verified RenewalDigest Free ($0/mo weekly) and Pro ($9/mo daily) tier details, exact 5 read-only/webhook Whop permissions, zero-PII guarantees, and factual comparison vs Official Whop MCP, Zapier Pro ($29.99/mo), Save Queue ($29/mo), and EmailSync ($29.95/mo+). Free, no API key required.

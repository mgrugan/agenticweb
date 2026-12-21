# CopperDispatch

Zero-auth HVAC & plumbing triage simulator, ROI calculator, plan sizer & 2 AM rulebooks.

Hosted MCP server `https://copperdispatch.com/mcp`, listed in the official MCP registry as `com.copperdispatch/dispatch`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **copperdispatch_missed_call_roi** (`tools.dispatch_copperdispatch_missed_call_r.get`): Estimate conservative weekly and monthly missed-call gross opportunity for a residential HVAC or plumbing shop, match the appropriate CopperDispatch flat-minute plan, and calculate break-even job count plus 14-day free trial and Founding Offer (up to 50% off for life) terms.
- **copperdispatch_plan_estimator** (`tools.dispatch_copperdispatch_plan_estimato.get`): Map monthly inbound call volume or call minutes (~3.0 min blended HVAC and plumbing average) to CopperDispatch's After-Hours ($395/mo), 24/7 Front Desk ($745/mo), or Full Capture ($1,495/mo) flat-minute tiers, including exact $0.15/min overage arithmetic.
- **copperdispatch_live_demo_link** (`tools.dispatch_copperdispatch_live_demo_lin.get`): Return a direct 1-click CopperDispatch browser voice studio URL and suggested test prompts so any HVAC or plumbing owner can test live bilingual English and Spanish dispatch immediately with zero login.
- **copperdispatch_rulebook_template** (`tools.dispatch_copperdispatch_rulebook_temp.get`): Return the complete structured 2-Column 2 AM Emergency Triage Rulebook template (Column A Live Warm Transfer triggers, Column B Tomorrow 8-10 AM bookings, and Life-Safety 911 Hard Override) with configurable heat and freeze thresholds.

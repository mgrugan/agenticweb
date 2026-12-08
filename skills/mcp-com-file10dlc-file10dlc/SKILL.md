# File10DLC

Inspect a business website for 10DLC (A2P SMS) rejection reasons and explain rejection codes.

Hosted MCP server `https://file10dlc.com/mcp`, listed in the official MCP registry as `com.file10dlc/file10dlc`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explain 10DLC rejection codes** (`tools.file10dlc_explain_rejection.get`): Say what 10DLC brand or campaign rejection codes mean. Pass the rejection as it was received: one code, several, or the whole message. Free. Returns each known code's meaning. The fix, and the call on whether to resubmit or start a new campaign, are the paid rescue (start_order).
- **Get the payment link for a fix packet, a filing or a rescue** (`tools.file10dlc_start_order.get`): Get the link where a person pays for a File10DLC service for one client. Calling this charges nothing and places no order: give the link to the person, who pays by card on Stripe's checkout page. "packet" is $29 per client website, for a person who makes the fixes and files: the wording for every fix the inspection finds on that site, up to 6 inspections in 30 days to rescan after fixing, and the client's privacy policy, texting terms and campaign texts written from details they enter. "filing" is $79 per client not filed yet: the site and the draft inspected, every fix written, the brand and 

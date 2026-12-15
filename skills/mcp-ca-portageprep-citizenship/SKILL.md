# Portage: Canadian citizenship

Canadian citizenship: live IRCC processing times, a 1,095-day eligibility check, timeline estimates

Hosted MCP server `https://portageprep.ca/mcp`, listed in the official MCP registry as `ca.portageprep/citizenship`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Canadian citizenship processing times and fees** (`tools.citizenship_get_citizenship_processing_t.get`): IRCC's current processing times for Canadian citizenship (grant and proof of citizenship, with IRCC's shorter time for replacement certificates and first-generation applications when it gives one), people waiting, the week of applications IRCC is sending Acknowledgements of Receipt (AOR) for, the citizenship fees, and IRCC's latest counts. Read hourly from IRCC by Portage. Use for questions like 'how long does Canadian citizenship take now?'.
- **Recent changes to Canadian citizenship** (`tools.citizenship_get_citizenship_updates.get`): What changed for people becoming Canadian citizens, newest first: IRCC's processing times, AOR week and fees as they move, new rules, bills in Parliament, court rulings and false claims checked. Each entry has its date, its status (in force, coming on a set date, proposed, not confirmed, not true) and its official source. Use for questions like 'did the citizenship rules change?', 'is the new citizenship bill law yet?' or 'any citizenship news this month?'.

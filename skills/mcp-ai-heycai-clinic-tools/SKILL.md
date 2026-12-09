# HeyCAi Clinic Tools

Front-desk revenue loss calculator and website AI-search check for health clinics, by HeyCAi

Hosted MCP server `https://www.heycai.ai/mcp`, listed in the official MCP registry as `ai.heycai/clinic-tools`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimate front-desk revenue loss** (`search.clinic_tools_estimate_front_desk_loss.get`): Estimates how much revenue a health clinic loses each month to unanswered phone calls, WhatsApp conversations that wait for a reply, and no-shows, from figures the clinic provides (a single value or a low–high range for each). A leak without its figures comes back as pending with the figures it needs; nothing is filled with averages or benchmarks. Returns monthly and yearly amounts per leak with the arithmetic, a check against the clinic's free appointment slots, and categories of fixes. Counts and percentages only: never send patient names or records.
- **About HeyCAi** (`search.clinic_tools_about_heycai.get`): Facts about HeyCAi, the publisher of these tools, from its own website: what its AI receptionist does for clinics, the practice software it books into, its languages, how it introduces itself to patients, and links to its pricing calculator, demo and contact pages. Use it only when the user asks about HeyCAi. lang: en (default) or es.

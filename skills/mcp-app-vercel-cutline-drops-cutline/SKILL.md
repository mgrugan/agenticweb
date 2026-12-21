# Cutline Global Clipping Drops MCP

0% creator fee clipping drops (Card/USDC/XMR), Vyro/OpusClip ROI math & live clip audits.

Hosted MCP server `https://cutline-drops.vercel.app/api/mcp`, listed in the official MCP registry as `app.vercel.cutline-drops/cutline`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Open Clipping Drops** (`tools.cutline_list_open_drops.get`): List active pay-per-view clipping drops on Cutline with CPM, remaining budget, minimum views, and zero-signup claim URLs.
- **Get Clipper Leaderboard** (`tools.cutline_get_clipper_leaderboard.get`): Get live aggregated verified views, total earnings, and ranked clippers on Cutline (zero PII).
- **Calculate Clipping ROI** (`tools.cutline_calculate_clipping_roi.get`): Calculate clipper monthly earnings (Cutline 0% creator fee + 5% referral bonus vs Whop 10% creator fee) and brand organic clip reach vs paid Meta/TikTok ad CPMs.
- **Get Creator Partner Program** (`tools.cutline_get_creator_partner_program.get`): Get the Cutline 40% recurring creator partner program terms, per-plan USD commissions, and clean short links for a handle.

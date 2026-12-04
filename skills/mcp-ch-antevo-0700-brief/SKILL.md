# The 07:00 Brief

Your agent knows the markets by 07:00, every day. We read them so you don't have to.

Hosted MCP server `https://api.antevo.ch/mcp/0700/mcp`, listed in the official MCP registry as `ch.antevo/0700-brief`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get morning brief** (`tools.n0700_brief_get_morning_brief.get`): The 07:00 Brief for one day: title, subtitle, hero line, market regime, what matters and why, the take, the signal being watched, upcoming catalysts, risks and what to watch, with that morning's Market Map, Big Picture and Three Minute Brief notes when they were published. Without a date it is the latest brief; with date (YYYY-MM-DD) it is the brief published that day.
- **List recent briefs** (`tools.n0700_brief_list_recent_briefs.get`): Recent editions of The 07:00 Brief, newest first: the date, title and hero line of each brief published in the last `days` days, today included (1 to 30, default 7).
- **Get risk radar** (`tools.n0700_brief_get_risk_radar.get`): The Risk Radar from The 07:00 Brief: the ranked risks being watched, each with its theme, trend, impact, probability, summary, the indicator to watch, what it would mean for portfolios, when it was first seen and on how many mornings it has appeared. The latest radar also gives when tracking began, how many mornings have been read and how many risks have been tracked. Without a date it is the latest radar; with date (YYYY-MM-DD) it is the radar published that day.
- **Get sector notes** (`tools.n0700_brief_get_sector_notes.get`): Sector notes from The 07:00 Brief, each with its sector, title, text and date. Five sectors: markets-commodities (Markets & Commodities), themes-ai-technology (AI & Technology), themes-energy-transition (Energy Transition), real-assets-energy (Energy) and geopolitics-core (Geopolitics). sectors narrows the set (all five by default); names outside the five are listed as unavailable. Without a date, the latest note in each sector; with date (YYYY-MM-DD), the notes published that day.

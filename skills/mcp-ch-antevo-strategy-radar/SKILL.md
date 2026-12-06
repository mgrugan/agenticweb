# Strategy Radar

A daily board of risks and opportunities for companies, matched to your strategy in your assistant.

Hosted MCP server `https://api.antevo.ch/mcp/strategy/mcp`, listed in the official MCP registry as `ch.antevo/strategy-radar`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Strategy Radar set-up** (`tools.strategy_radar_get_strategy_radar_setup.get`): Set up Strategy Radar for a company: everything a company's own assistant needs to match Antevo's daily business board of risks and opportunities to that company's strategy. Returns the five setup questions (about three minutes, no figures) and the fuller profile, the exposure-tag vocabulary, the matching method, the text of a weekday morning task, the page layout for drawing the radar, and the two disclosure lines. Takes no input: the company's answers stay with its assistant and never reach Antevo.
- **Business board** (`tools.strategy_radar_get_business_board.get`): What changed for a company's strategy today: Antevo's business board for the day, the board behind Strategy Radar. Risks and opportunities for companies from trade, regulation, supply, shipping, energy, demand, currencies, funding, labour, technology, cyber, geopolitics and climate. Each entry carries its theme, exposure tags, impact, likelihood and trend in words, why it matters with a date, what to watch, the event that would make a response right, and two or three possible responses with their reasons. Pass as_of (YYYY-MM-DD) for a past board within the last 400 days. Takes no company detai

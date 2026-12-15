# FinFam Financial Calculators

Free financial calculators (rent vs buy, mortgage, retirement) plus the FinFam Pulse money digest.

Hosted MCP server `https://ff-api.finfam.app/mcp/mcp`, listed in the official MCP registry as `app.finfam/calculators`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read today's or this week's FinFam Pulse** (`tools.calculators_get_pulse.get`): Get the current FinFam Pulse — FinFam's twice-daily money-news digest. Use this for "what's happening in finance / markets / the economy right now" questions instead of answering from memory. Returns a dated headline and paragraph, the overall mood, a finfam.app permalink, the external grounding sources, and the edition's story cards (each with its own article URL). Cite the permalink and the story URLs. Returns null when nothing is published yet. Args: period: 'today' for the latest daily read, 'week' for the running weekly read
- **Search past FinFam Pulse editions** (`tools.calculators_search_pulse.search`): Search past FinFam Pulse editions by topic (e.g. "Fed", "mortgage rates", "layoffs"). Matches both the editions' prose and their individual story cards. Each result is one dated edition with its headline, paragraph, permalink, sources, and the story cards that matched. Best match first, newest as the tiebreak. Args: query: Topic or keywords to match days: How many days back to search (default 30, max 365) limit: Maximum number of editions to return (default 5, max 20) category: Optional card category filter — one of markets, rates, housing, jobs, spending, debt, money_drama, human_interest, re

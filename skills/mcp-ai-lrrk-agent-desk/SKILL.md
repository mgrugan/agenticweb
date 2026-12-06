# LrrK Agent Desk

Read-only tools for cited LrrK evidence, weekly publication changes, and reviewed service referrals.

Hosted MCP server `https://lrrk.ai/mcp/public`, listed in the official MCP registry as `ai.lrrk/agent-desk`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check reviewed LrrK updates** (`tools.agent_desk_lrrk_check_updates.get`): Get exact record additions, corrections, and withdrawals between saved published version keys and the current public versions. Corrections identify verified changes to public fields where historical detail exists. Withdrawals link to a persistent public notice for the comparison. Follow nextPage with the same knownVersions before saving the new keys. An unknown checkpoint or unavailable source means the exact comparison is incomplete.
- **Find public LrrK evidence** (`tools.agent_desk_lrrk_find_evidence.search`): Search published LrrK Letters, reviewed Hardware Attack Library records, and admitted Intelligence Product metadata. Returns bounded excerpts and canonical source links. Historical paid publication bodies are never returned.
- **Map public evidence coverage** (`tools.agent_desk_lrrk_map_coverage.get`): Find published references about a topic. With a device class, match its phrase in HAL titles or device fields, public Letters, and Intelligence titles, products or tags before ranking up to eight results. Each source reports its verified match count or unavailable. A mention does not establish device applicability.
- **Find a LrrK review path** (`tools.agent_desk_lrrk_find_service.search`): Find LrrK's human-reviewed Assess, Engage, Monitor, or one-question Evidence Brief path for a stated need. Returns criteria and a first-party link; no inquiry is submitted and no work is initiated.

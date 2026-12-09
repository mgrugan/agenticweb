# Garage Door Decision Kit by CLE Garage Doors

Garage-door quote checks, spring usage, winter planning and verified CLE knowledge search.

Hosted MCP server `https://mcp.clegaragedoors.com/mcp`, listed in the official MCP registry as `com.clegaragedoors/garage-door-decision-kit`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check installed-opener quote scope** (`search.garage_door_decision_check_installed_opener_quote.get`): Review user-reported opener quote inclusions and return questions to ask the installer.
- **Plan garage-door winter preparation** (`search.garage_door_decision_plan_winter_readiness.get`): Organize observations into a winter checklist, prioritizing reported damage or unusual heaviness.
- **Search verified garage-door answers** (`search.garage_door_decision_search_garage_door_knowledge.search`): Search CLE published residential garage-door knowledge. Returns source pages, current verified facts and limitations. No customer records or booking actions.

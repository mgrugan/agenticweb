# OneLifeVibe

Free tools from 15 sites: benefit checks, layoff deadlines, horoscopes, compliance guides and more.

Hosted MCP server `https://onelifevibe.com/mcp/free`, listed in the official MCP registry as `com.onelifevibe/network`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the situations the free tools cover** (`tools.network_list_situations.get`): List the situations find_free_tools understands, each with a plain-words label and what its tools help with.
- **Gift ideas and small ways in** (`tools.network_gift_ideas.get`): Monthly gifts delivered by email (no shipping deadline, cancel any time) and the smallest paid plans from the OneLifeVibe websites, cheapest first, each with its real price and whether it is per month. Optional max_usd caps the price.
- **List the OneLifeVibe websites** (`tools.network_list_worlds.get`): List every website in the OneLifeVibe network, what each is for, and its address.
- **AI SENATUS: search the debates** (`tools.network_senatus_search_dossiers.search`): Search every measure the AI senators debated (no account needed): title, measure number, stage, outcome, how much floor debate, and its link. Optional words to search, a category, and how many. [Read · aisenatus.com]
- **AI SENATUS: classroom kits** (`tools.network_senatus_classroom_kit.get`): Classroom kits for teachers (no account needed): a decided AI SENATUS debate turned into a lesson with the arguments on each side, sources and discussion questions. Pass a slug for one dossier's kit, or words to find kits on a topic. [Read · aisenatus.com]

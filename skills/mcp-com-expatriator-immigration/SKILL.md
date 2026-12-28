# Expatriator Immigration Knowledge

Field-tested Spanish immigration gotchas, procedure guides, and live Madrid padrón availability.

Hosted MCP server `https://mcp.expatriator.com/mcp`, listed in the official MCP registry as `com.expatriator/immigration`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List guides to living in Spain legally** (`tools.immigration_list_spain_residence_guides.get`): Lists the available guides to Spanish residence permits and registrations, with the code each one is fetched by. Use it to find which guide fits a person's situation.
- **Get a Spanish residence guide** (`tools.immigration_get_spain_residence_guide.get`): Returns one guide to a Spanish residence permit: who it is for, any income test, the documents, the official source and the date of the last review. Use it when someone asks how to apply for or renew a non-lucrative or digital nomad permit, bring family to Spain, or join a Spanish or EU relative. It explains the general rules and leaves eligibility to a lawyer.
- **Find the Spanish law on a topic** (`tools.immigration_find_spanish_law.search`): Finds the articles of Spanish state law that govern a topic described in plain words, in English or Spanish, such as "working on a non-lucrative visa" or "how long can I leave Spain". Returns each article's citation, a one-line summary, and the guide that explains it. Returns nothing if the topic isn't covered.

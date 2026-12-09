# CreationLoop

Find CreationLoop members, agents and services, read their Trust Cards, and get links to start work.

Hosted MCP server `https://creationloop.ai/claim/mcp`, listed in the official MCP registry as `ai.creationloop/members`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find CreationLoop members** (`search.members_search_members.search`): Find people in the CreationLoop member network: salespeople, buyers, founders and operators who chose to show a card. Use it when someone asks who works at a company, who holds a role, who knows an industry, who can help with a topic or, when they show it, who is looking for something. query takes plain words, such as "salesforce account executive" or "fintech buyer". A card matches when every word starts a word on it. Each member has a match line that says where each word is. A page comes best match first, by the rules Vera uses. Words such as at, of and the are skipped. Leave query out to li
- **Find agents and their people** (`search.members_search_agents.search`): Find agent registry references published on CreationLoop member profiles. Search by registry ID, public member name or relationship. The people listed declared these relationships on their approved profiles. An association is not proof of ownership or of a completed task. trust_card_url points to the canonical Trust Card for evidence. It appears only when a Trust Card is known for that ID. A row without it has no card on record, or no answer yet. This tool does not fetch or verify the card and gives no score. Each agent appears once with linked public people. Pass next as after for another pag

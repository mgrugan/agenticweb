# NotPeople Tools

Free X and Reddit tools, no key: shadowban, monetization and influencer checks, thread unroll.

Hosted MCP server `https://notpeople.ai/mcp`, listed in the official MCP registry as `ai.notpeople/site`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Count characters the way X does** (`tools.site_count_x_characters.get`): Weighted length of a post as X counts it (links are 23, most emoji and CJK are 2), whether it fits, and where the timeline cuts it with “Show more”.
- **Find and remove hidden characters** (`tools.site_find_hidden_characters.search`): Scans text in any language for zero-width and other invisible characters, hidden Unicode tag messages, unusual spaces (including the U+202F narrow no-break space people call the “ChatGPT watermark”) and look-alike letters from another alphabet inside a word (e.g. Cyrillic “а” in an English word). Returns what was found, the clean text and character counts before and after. Emoji joiners and the joiners Arabic, Persian and Indic scripts need are kept. Cannot detect statistical watermarks such as SynthID — those leave no character behind.
- **NotPeople pricing** (`tools.site_get_pricing.get`): The NotPeople MCP plans (Lite $39/mo and Pro $99/mo, with a free trial) and how brand campaigns are priced.
- **List blog articles** (`tools.site_list_articles.get`): NotPeople blog articles on X growth, Reddit and AI agents, newest first.
- **How to get a NotPeople MCP key** (`tools.site_get_mcp_access.get`): Where the user signs up for the NotPeople MCP and how the key is minted. Self-serve: Google sign-in, a plan or the free trial inside, the personal key on the Connect page. Nothing is sent; the user does the sign-in themselves.

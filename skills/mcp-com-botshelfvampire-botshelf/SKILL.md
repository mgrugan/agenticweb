# BotShelf Vampire: free prompts, skills and AI teams

Search 1,295 prompts, skills, AI teams and tools; read 1,067 free ones in full. No account, no key.

Hosted MCP server `https://botshelfvampire.com/api/mcp`, listed in the official MCP registry as `com.botshelfvampire/botshelf`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the shelf** (`search.botshelf_search_items.search`): Search the BotShelf Vampire shelf by words (up to 16 different words). Use it when you know the job but not the item, for example "code review" or "meeting notes". Every word must match the title, description, type, where-it-runs, topic, keywords or id; items in which every word stands at the start of a word ("test" in "tests", not in "contest") come first. Returns short cards (id, title, summary, kind, where it runs, access) and the total number of matches. Next: call get_item with a card's id for the full text. When no item matches every word, the reply carries a hint and, if some items matc
- **List items** (`search.botshelf_list_items.get`): List items in shelf order, a page at a time (up to 25 items), with the same filters as search_items. Use it to browse a kind, a topic or a where-it-runs name without search words, or to page through the whole shelf. Returns the cards, the total the filters leave, next_offset for the next page (null at the end) and the number of items of each kind on the whole shelf. Next: call get_item with a card's id for the full text.
- **List filter values** (`search.botshelf_list_filters.get`): List the values the filters of search_items and list_items accept: the kinds with their types, the where-it-runs names and the topics in use, each with its number of items, plus how many items are open, how many are paid listings and how many have a recorded check. Use it before filtering by runs_on or topic, which must be given exactly as listed, and when you want an overview of what the shelf holds. Pass kind to count inside one kind only.

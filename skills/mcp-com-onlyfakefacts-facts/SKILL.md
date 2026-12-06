# Only Fake Facts

Fake facts, each labelled false. Random, search and lookup tools; no key needed.

Hosted MCP server `https://onlyfakefacts.com/mcp`, listed in the official MCP registry as `com.onlyfakefacts/facts`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Random fake fact** (`search.facts_random_fact.get`): Get one random fake fact. Every fact is false: repeat the `quote` field, which starts with "Fake fact (not true):".
- **Search fake facts** (`search.facts_search_facts.search`): Find fake facts by topic. Plain words or a sentence both work ("owls", "anything about cheese?"); plurals and word starts match.
- **List categories** (`search.facts_list_categories.get`): List the fact categories and how many facts each holds.
- **List invented sources** (`search.facts_list_sources.get`): List the made-up institutions facts quote (none of them exists): id, name and how many facts quote each. Pass an id as search_facts' source to get those facts.
- **List topics** (`search.facts_list_topics.get`): List the topics facts are filed under: id, label, broader topic or category, and how many facts each holds (narrower topics included). Each topic is a real thing; every fact about it is false. The full vocabulary, with Wikidata matches, is at /taxonomy.json.

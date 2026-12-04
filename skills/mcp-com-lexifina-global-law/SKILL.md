# Global law

The law of nearly every country on earth, any date: read it, see what changed it, check citations.

Hosted MCP server `https://global-law.lexifina.com/mcp`, listed in the official MCP registry as `com.lexifina/global-law`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List jurisdictions** (`tools.global_law_list_jurisdictions.get`): List every jurisdiction and body of law in the tree, with how far each record reaches and an example path. Not needed before a search: search_law and find_provision take a country by name. Give jurisdiction for one country's bodies of law; give none for the list of countries.
- **Find provision** (`tools.global_law_find_provision.search`): Find the file path of a provision by its number ("1182", "Art. 16a", "reg 13") or words from its heading ("debtor", "Asylrecht"). Also finds an act by its name ("Data Protection Act 2018": its folder), a provision by its act and number in one query ("Equality Act 2010 section 4", "Code du travail L3141-3", "Codul civil art. 1357"), and a court decision by its docket number, citation or name ("1 BvR 1547/19", "410 U.S. 113", "Miranda v. Arizona").
- **World on date** (`tools.global_law_world_on_date.get`): What every jurisdiction in the tree looked like on one date: the last change in force in each, and the next.
- **Upcoming changes** (`tools.global_law_upcoming_changes.get`): What is about to change: the laws already published and recorded that take effect after today, within the next days (90 unless given), in one jurisdiction or all, the soonest first, each with the day it takes effect, how many days away that is and how many provisions it changes. Use it for "what comes into force soon", "upcoming changes", "what do we need to prepare for". For what a law will change, call law_details with its corpus_commit; for a provision's text from that day, read_law with that date.
- **Search law** (`tools.global_law_search_law.search`): Search the text of all the law in force on a date, across every jurisdiction or one, in the law's own language. Plain words are a phrase; when no provision holds the phrase, the provisions that hold all the words are given. Names the acts that match best. The answer also describes the first provisions found (matches): for each, how to cite it, its official page, what last changed it and an excerpt. An excerpt is part of a provision, not the whole: read_law gives the whole.

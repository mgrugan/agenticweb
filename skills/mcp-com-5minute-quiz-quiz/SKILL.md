# 5 Minute Quiz

Free pub quiz rounds with answers. Mix a quiz and get a link that runs it from your phone.

Hosted MCP server `https://www.5minute-quiz.com/api/mcp`, listed in the official MCP registry as `com.5minute-quiz/quiz`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Mix a quiz** (`tools.quiz_mix_quiz.get`): Mix a ready-to-run 5-round pub quiz and get a link that opens it on 5 Minute Quiz. Standard style follows the site's random mix: 1 General Knowledge + 1 Picture + 1 Music + 2 Themed rounds. Christmas style uses Christmas rounds first. Returns the rounds and play_url (questions and answers open on the site, not here).
- **List rounds** (`tools.quiz_list_rounds.get`): List 5 Minute Quiz rounds (title, type, number of questions, Christmas, page link), optionally by type or Christmas only.
- **Search rounds** (`tools.quiz_search_rounds.search`): Find 5 Minute Quiz rounds by words in their title or intro, or by type (e.g. 'pies', 'christmas films', 'music'). Best matches first. Titles can be playful, so a word search can miss a round that fits; list_rounds returns every round.
- **Search rounds by topic** (`tools.quiz_search.search`): Search 5 Minute Quiz rounds by topic. Returns ids (round slugs) to pass to fetch.

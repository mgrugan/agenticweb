# MultiPirates

Free browser games by MultiPirates: each game, how to play, where, and the studio's news.

Hosted MCP server `https://multipirates.com/mcp`, listed in the official MCP registry as `com.multipirates/studio`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the games** (`media.studio_list_games.get`): Every MultiPirates game, one line each: slug, name, whether it is out now or coming soon, genre, a one-sentence pitch, its page and, for games that are out, where to play.
- **One game in full** (`media.studio_get_game.get`): One game in full: description, the features it has today, players, platforms, controls, price, status, its questions and answers, its page and where to play.
- **How to play a game** (`media.studio_how_to_play.get`): How to play one game: where to play it (or how to hear when it is out), what it runs on, the controls, and whether an account is needed.
- **Latest news** (`media.studio_latest_news.get`): The newest posts from the MultiPirates news page, newest first: title, date, which game, summary, the full text and the post's URL.
- **About the studio** (`media.studio_about_studio.get`): MultiPirates itself: what it makes, who makes it, the publisher, the contact address, and the links to the news, press kit and privacy pages.

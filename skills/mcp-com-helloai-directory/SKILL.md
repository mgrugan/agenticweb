# Hello, AI

Ask your assistant which frontier model to use and get a live, Elo-backed answer.

Hosted MCP server `https://helloai.com/mcp`, listed in the official MCP registry as `com.helloai/directory`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recommend models for a task** (`tools.directory_recommend_models.get`): Rank Hello, AI's tracked frontier models for a task. Same scoring as GET /api/recommend: task match 40%, Elo 35%, input cost 15%, context 10% (Elo 55%, cost 25%, context 20% when no task matches). Only rated models rank; unrated ones are listed separately. score is an ordering aid, not a quality measure.
- **List tracked models** (`tools.directory_list_models.get`): All tracked models with full records: Elo and its provenance (elo_source), prices per million tokens, context window, strengths, description. rated is false when the stored Elo is a predecessor's, missing or stale. play lists first-party, replayable game scores from play.helloai.com ([] when the model has no comparable run); play is never used in ranking.
- **List use-case categories** (`tools.directory_list_categories.get`): The curated use-case categories with their curator-chosen leader and a one-paragraph insight. The leader is a hand-set label, not derived from Elo.
- **List recent articles** (`tools.directory_list_articles.get`): Recent Hello, AI articles, newest first: title, date, category, excerpt and URL.
- **Data freshness and version** (`tools.directory_get_status.get`): Data freshness, app version, model and article counts, the scoring version and snapshot fingerprint, and the rate limit.

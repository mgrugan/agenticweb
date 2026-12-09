# co.pixelcove/topic-scorer

Score pages against 11,485 public taxonomy categories by embedding similarity. Free.

Hosted MCP server `https://topic-scorer.pixelcove.co/mcp`, listed in the official MCP registry as `co.pixelcove/topic-scorer`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Taxonomies** (`tools.topic_scorer_topic_scorer_taxonomies.get`): Lists the six taxonomies with their label and category count. Free. Call it first to pick the taxonomy for topic_scorer_find.
- **Find Categories** (`tools.topic_scorer_topic_scorer_find.search`): Finds categories whose path contains the query (case-insensitive substring), optionally within one taxonomy. Free. Returns up to `limit` hits with id and path; pass the id as `category` to the scoring tools.
- **Score Text** (`tools.topic_scorer_topic_scorer_score.get`): Scores text against every category in all six taxonomies (one embedding, cosine similarity) and returns the top `per` rows per taxonomy. With `taxonomy` and `category` it also returns the target's rank, score, gap to #1, and a phrase bank split into phrases the text already uses and phrases it does not. Read the rank and the gap, not the raw percent (scores compress into a 70 to 90 band). Free; read-only and safe to retry.

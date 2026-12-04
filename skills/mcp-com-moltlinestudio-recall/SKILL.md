# Moltline Recall

A portable knowledge-graph memory you pass in and get back. No database. 4 of 6 free.

Hosted MCP server `https://mcp.moltlinestudio.com/recall`, listed in the official MCP registry as `com.moltlinestudio/recall`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Graph Upsert** (`tools.recall_graph_upsert.get`): Fold new facts into a memory graph and get the whole graph back. FREE. Idempotent by construction: re-adding the same entity, observation or relation changes nothing, so an agent that replays its own history does not end up with a graph full of duplicates. Typical input {"graph": {"entities": [], "relations": []}, "entities": [{"name": "Acme Corp", "type": "company", "observations": ["renewed in March"]}]} returns {"graph": {...}, "added": {"entities": 1, "observations": 1, "relations": 0}, "merged": 0}. Use as the single write path for memory. Not for reading it back selectively - that is gra

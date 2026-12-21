# ODEI

Keyless read-only DeFi, gas, rates and macro data for agents; every number has source and read time

Hosted MCP server `https://network.odei.ai/mcp`, listed in the official MCP registry as `ai.odei/connect`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Ask a money question** (`data.connect_odei_ask.get`): A money question answered from ODEI Research (GET /api/research/v1/ask): ranked rows with sources and read times, and the rows skipped and why. Big answers: pass limit. Pass goal, or plain words in q.
- **Quick start and parameters** (`data.connect_odei_docs.get`): No path: the quick start and every readable path with its summary. With path: that path's parameters from the OpenAPI.

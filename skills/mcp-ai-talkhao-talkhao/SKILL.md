# Talkhao

Look up Chinese words with pinyin, meanings, HSK level, strokes and sound; see your HSK progress.

Hosted MCP server `https://talkhao.ai/mcp`, listed in the official MCP registry as `ai.talkhao/talkhao`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Practice HSK words** (`tools.talkhao_practice.get`): Deal a short Chinese vocabulary quiz of 3 to 10 HSK 1-6 words, each with four meaning choices from the same HSK level. When the learner's Talkhao account is connected, draws from their due words first; otherwise draws from the requested HSK level (default HSK 1). Answers are graded on the server — the right option is never included in the round.

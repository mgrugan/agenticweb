# Korea Number & Format Checks

Korean business registration number check digits, won amounts in Korean words, phone normalization.

Hosted MCP server `https://opencurrent.ai/mcp/kr-format`, listed in the official MCP registry as `ai.opencurrent/kr-format`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Write a won amount in Korean** (`tools.kr_format_kr_amount_in_words.get`): Write an amount in Korean won as words: formal (계약서·영수증 style, e.g. 금 일백이십삼만사천오백원정) and plain (e.g. 백이십삼만 사천오백 원).

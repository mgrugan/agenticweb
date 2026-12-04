# JPVerify

Japan company, T-number, invoice issuer and address checks for AI agents, paid per call via x402.

Hosted MCP server `https://api.jpverify.com/mcp`, listed in the official MCP registry as `com.jpverify/jpverify`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **JPVerify guide (free)** (`places.jpverify_jpverify_guide.get`): Free. Returns the JPVerify tool catalog with prices, use_when guidance and example inputs, plus how x402 payment works; pass a natural-language question to get the single recommended tool and suggested input. / 無料。JPVerifyのツール一覧（料金・用途・入力例）とx402決済方法を返します。質問を渡すと最適なツールと入力例を返します。
- **API key credit balance (free)** (`places.jpverify_jpverify_balance.get`): Free. Returns the prepaid credit balance (free and paid parts) of the account whose API key this MCP connection uses, plus the top-up URL. Use when: before a large batch, or after an insufficient_credits error. Connections without an API key (x402) have no balance. / 無料。このMCP接続のAPIキーのアカウント残高（無料分・購入分）とチャージURLを返します。

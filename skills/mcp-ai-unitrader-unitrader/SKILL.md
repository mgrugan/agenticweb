# Unitrader

Learn how Unitrader's AI trader works, see what it did today, and pick up trading basics.

Hosted MCP server `https://api.unitrader.ai/mcp`, listed in the official MCP registry as `ai.unitrader/unitrader`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Unitrader** (`tools.unitrader_about_unitrader.get`): What Unitrader is, how its AI trader works on a person's own brokerage account, its built-in safety rules, the three ways to use it, and the plans and prices.
- **What Unitrader's AI did today** (`tools.unitrader_ai_activity_today.get`): How many market checks Unitrader's AI made across all accounts in the last 24 hours, how often it chose to wait, how many trade ideas its risk rules held back, and how many trades it placed. Platform-wide counts only: no markets, accounts or people.
- **Trading lesson** (`tools.unitrader_trading_lesson.get`): A short, plain-English lesson on a trading idea (for example stop-losses, spreads, position size, leverage, order types) or on how Unitrader handles it. Education only, never a recommendation. Leave the topic out to list the lessons.
- **Get started with Unitrader** (`tools.unitrader_get_started.get`): How to start using Unitrader, beginning free with practice money, and the link to sign up.

# dayStoic.com

Daily Stoic quote, principle and two-minute exercise. Free, no account. Premium: journal access.

Hosted MCP server `https://www.daystoic.com/api/mcp`, listed in the official MCP registry as `com.daystoic/daystoic`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Daily Stoic practice** (`tools.daystoic_daily_practice.get`): Returns a versioned Stoic reflection workflow for a date: source quote, principle, commentary, prompt, and two-minute action when published. Stateless and non-clinical; no account required.
- **List quizzes** (`tools.daystoic_list_quizzes.get`): Lists dayStoic.com quizzes with name, one-line description, length, and whether the free MCP tier can run them. Does not return questions or scoring. Optional language.
- **My quiz history** (`tools.daystoic_my_quiz_history.get`): Returns the connected Premium user's recent quiz scores and bands. Requires an authorized dayStoic.com token and an active Premium plan.

# NegativeEV bet checker

Grade any MLB, WNBA, PGA or ATP bet against thousands of play-by-play sims. No key, no signup.

Hosted MCP server `https://negativeev.com/mcp`, listed in the official MCP registry as `com.negativeev/bet-checker`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Today's slate** (`tools.bet_checker_get_slate.get`): Which of MLB, WNBA, PGA, ATP, and NFL have a checkable slate right now - at least one simulated game that has not started. Pass `sport` for one; omit it for all. Free, spends no check. It is not required before `check_bet`, which reports a missing slate itself at no cost. Call it to answer "what can be checked today", or after a `no_slate` or `ungraded` result, which mean the game is not on the simulated slate rather than that the bet was worded wrong.
- **Checks remaining** (`tools.bet_checker_get_usage.get`): How many bet checks the caller has left and when the next one frees up - 100 a day shared per device anonymously, 1000 an hour with a signed-in user's token. Free, spends no check. It grades nothing, so it is not a step before a check: call it when a check comes back refused for quota, or before working through a long list of bets.

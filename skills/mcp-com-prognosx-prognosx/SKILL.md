# PrognosX

Polymarket sports analytics: check a wallet before copying it, big bets, open robot record.

Hosted MCP server `https://prognosx.com/mcp`, listed in the official MCP registry as `com.prognosx/prognosx`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **PrognosX robot: public record** (`data.prognosx_robot_record.get`): The public record of the PrognosX robot that bets real money on Polymarket: settled bets won–lost, profit in dollars and the latest settled bets. Bets still waiting for a result are only counted, not shown.
- **Biggest Polymarket sports bets today** (`data.prognosx_big_bets_today.get`): The biggest sports bets placed on Polymarket in the last 24 hours (30-minute delay), as the public PrognosX site shows them: match and amount. Which side the money is on before the match ends is in PrognosX Pro; settled bets show the side and result.
- **PrognosX pick of the day** (`data.prognosx_pick_of_the_day.get`): Today's free PrognosX pick of the day and parlay (match, bet, odds, why), plus the public 30-day record of both.

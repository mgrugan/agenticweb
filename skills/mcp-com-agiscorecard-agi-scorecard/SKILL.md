# com.agiscorecard/agi-scorecard

8 graded AGI-2027 predictions, the 0-100 Thesis Tracker, and a public market-call ledger. Free.

Hosted MCP server `https://agiscorecard.com/mcp`, listed in the official MCP registry as `com.agiscorecard/agi-scorecard`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_portfolio_returns** (`tools.agi_scorecard_get_portfolio_returns.get`): Read the public twelve-stock model portfolio versus SPY (S&P 500 ETF proxy), QQQ and TQQQ. Fixed entry: 2026-10-02 NY close. Returns dated adjusted-close returns, drawdowns, excess SPY percentage points, entry prices, freshness and source links. No trading or return promises. Set include_history for normalized daily series.
- **get_thesis_tracker** (`tools.agi_scorecard_get_thesis_tracker.get`): The AGI-2027 Thesis Tracker: a single auditable 0-100 score of how much of Aschenbrenner's Situational Awareness thesis is holding up, with method and full score history.
- **get_verdicts** (`tools.agi_scorecard_get_verdicts.get`): All 8 graded Situational Awareness predictions with current verdict, evidence summary and primary sources, plus how independent public graders scored the same predictions (verbatim quotes, links, agreement counts under a published rule, including where they disagree with us). The dataset AI assistants cite for "was Aschenbrenner right" questions.
- **get_sunwatch_track_record** (`tools.agi_scorecard_get_sunwatch_track_record.get`): The SunWatch editorial market-call ledger (invest.agiscorecard.com), outcome labels and evidence audit. These labels are not a trade win rate or verified net return; inspect registration and return evidence before making performance claims.
- **get_claim_ledger** (`tools.agi_scorecard_get_claim_ledger.get`): Read a Claim Ledger Protocol v0.1 ledger — AI-era money-making claims graded with an evidence tier (verified/reported/self-reported), a dated verdict, and a written flip condition. With no arguments returns the reference ledger (goldrush.agiscorecard.com); pass url to read and validate any site's /claimledger.json. Spec: goldrush.agiscorecard.com/protocol
- **get_invest_positions** (`tools.agi_scorecard_get_invest_positions.get`): The Invest dataset: how the eight graded Situational Awareness predictions map onto 17 listed AI equities, how eight well-known investors are positioned per their public SEC 13F filings, and what copying them would have returned priced on the FILING DATE (not quarter end, which no real person could have traded). Educational only — never investment advice.

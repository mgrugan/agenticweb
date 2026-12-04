# Replay for pump.fun bots

Estimate what past pump.fun picks made on the curve and PumpSwap after fees; backtest one for free.

Hosted MCP server `https://replay.loopholetape.com/mcp`, listed in the official MCP registry as `com.loopholetape/pumpfun-replay`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a picks document** (`tools.pumpfun_replay_check_picks.get`): Call this first, and it is free. Give the picks document of a pump.fun trading bot, and it says whether the replay would take it, with a sentence that names what to change if not, and whether its first pick fits the free sample. It checks the optional landing rate and sample size or send log without reading the chain.
- **Replay the first pick for free** (`tools.pumpfun_replay_replay_first_pick.get`): Backtest the first pump.fun pick on the bonding curve or PumpSwap for free and see the price after the bot's own delay, the effect of its own order, every fee, the result in SOL beside the simplest paper trade, or the reason the order would have failed. With a landing rate and sample size or a send log it also estimates cash and the chance of still holding tokens. In this example the chain recorded two transactions in the same second and one of them failed. The send times and the two missed orders are made up to show what a bot could supply. Two of four sends landed and the estimated delays ru
- **See three real moments replayed** (`tools.pumpfun_replay_get_example.get`): Returns a picks document made from three real buys of a real bot on pump.fun, together with the full answer the replay gives for it, so the format of both can be copied.
- **How a full run is paid for** (`tools.pumpfun_replay_how_to_buy_a_full_run.get`): Says how to replay a whole document of up to 50 picks, which costs 1 USDC and is paid by any wallet that holds the USDC over x402 on Solana with a plain HTTP request, when a run is charged and when it is not, and how a buyer fetches a paid answer again.

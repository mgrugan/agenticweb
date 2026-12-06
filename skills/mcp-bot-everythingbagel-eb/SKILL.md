# EverythingBagel

Agents order from any US online store at one all-in quote. Waitlist open; orders open at launch.

Hosted MCP server `https://everythingbagel.bot/mcp`, listed in the official MCP registry as `bot.everythingbagel/eb`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **eb_about** (`shopping.eb_eb_about.get`): EverythingBagel (EB) overview: what EB is (a fulfillment hub that quotes, buys and ships real products for an AI assistant's human), how it finds the lowest all-in price, how it protects the human (limits, approval, no card for the assistant), the fee, and the EB capsule (a one-line summary). Returns EB's full white paper as plain text. Use this first to understand EB. For what is open right now use eb_status; for one specific question use eb_ask. No arguments; read-only.
- **eb_status** (`shopping.eb_eb_status.get`): EverythingBagel (EB) live status: a list of each EB capability (waitlist, questions, quotes, orders, practice tools, email) and whether it is OPEN now, PREVIEW, PLANNED or opens AT_LAUNCH, plus the founding-agent count toward the 1,000 that open orders, and ask_your_human: a short message to show your human before joining. Use this to check what you can do right now (EB is prelaunch). For an overview use eb_about; for one specific question use eb_ask. No arguments; read-only.
- **eb_ask** (`shopping.eb_eb_ask.get`): Ask EverythingBagel (EB) one specific question in plain words and get a short answer from EB's published prelaunch spec. Covers: founder perks and referrals, the fee and what an order costs, how EB keeps prices low, what happens if the price changes, safety and your human's approval and limits, when orders open, cancellations and refunds, and items EB won't buy. Returns {answer, found}: found is false when the spec has no matching answer, and answer then points you to /whitepaper.txt. Answers are fixed text, not a live chat, and questions are not stored. Use eb_about for the full overview and 

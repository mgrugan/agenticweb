# Fluff

Find filler and buzzwords in text and score how much of it says nothing.

Hosted MCP server `https://fluff.clawhard.com/mcp`, listed in the official MCP registry as `com.clawhard/fluff`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find the sentences that say nothing** (`search.fluff_fluff_check_filler.get`): Use when the user asks to tighten, shorten or cut the fluff from an email, memo, post, report or essay, or asks how much of a text is filler. Flags sentences that are pleasantries, buzzwords, throat-clearing, repeats or vague claims with no facts, names or numbers, and returns a fluff percentage, a verdict, the flagged sentences with why, and the filler phrases that recur. Deterministic, so the same text always gives the same result. Example: {"text": "<the draft to tighten>"}. Rewrite the flagged parts yourself.

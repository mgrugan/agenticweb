# Interva

Harmonised, cited statistics by country and year. Free, no key, up to 2,000 requests a day.

Hosted MCP server `https://api.interva.co/mcp`, listed in the official MCP registry as `co.interva/interva`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Answer a question with its figure** (`data.interva_answer.get`): The official figure a question asks for, ready to quote. Use this first for any number about a country, region or commodity: economy, people, health, work, climate, trade, prices, exchange and interest rates. `answered`: `answer` is the sentence, `values` the figures, each with its period, unit, publisher and page, and `citation` cites them. `choose`: several things could be meant; `alternatives` holds each with its own `figures`, and `only_this` is what sets it apart. Quote the one that is what was asked, or none. Another year or a similar indicator is never given as the answer. No live price

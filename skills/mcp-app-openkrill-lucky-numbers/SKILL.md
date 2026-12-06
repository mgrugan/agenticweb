# Lucky Numbers

Random number picks for fun: lottery-style presets, a custom range, daily numbers from a name.

Hosted MCP server `https://luckynumbers.fuseapi.app/mcp`, listed in the official MCP registry as `app.openkrill/lucky-numbers`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Lucky Numbers** (`tools.lucky_numbers_lucky_numbers.get`): Random number picks for fun, like an "I'm feeling lucky" button. Presets: powerball (5 of 1-69 plus 1 of 1-26), mega_millions (5 of 1-70 plus 1 of 1-24), euromillions (5 of 1-50 plus 2 Lucky Stars of 1-12), uk_lotto (6 of 1-59), or custom with min, max and numbers. Give seed_text (a name or a birthday) for one set of numbers that stays the same for that text all day (UTC) and changes the next day. This is entertainment only: it predicts nothing, every combination has exactly the same odds, and no pick improves the chance of winning. Always show the user the note field with the numbers.

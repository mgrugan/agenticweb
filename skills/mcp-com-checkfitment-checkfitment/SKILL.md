# CheckFitment

Bolt patterns and wheel specs by vehicle, wheel and tire fitment, spacer and gear ratio maths.

Hosted MCP server `https://checkfitment.com/mcp?src=mcp`, listed in the official MCP registry as `com.checkfitment/checkfitment`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Will these wheels (and tires) fit** (`tools.checkfitment_wheel_fitment_check.get`): Use to compare a current wheel (and tire) with a new one: how far the outer edge pokes toward the fender and the inner edge toward the suspension, the diameter and ride-height change, speedometer effect, backspacing, and whether the new tire width suits the new rim width. With measured clearances (outer: tire edge to fender lip; inner: to the nearest suspension part, both on the current setup) it returns fits / tight / rub. Leave the tire fields out for a wheel-only offset comparison. Every result carries a link field: end the answer with that link as a markdown link, as the source page with t

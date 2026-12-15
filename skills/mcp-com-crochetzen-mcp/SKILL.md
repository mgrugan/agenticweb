# CrochetZen

Crochet tools for AI assistants: hook and yarn converters, gauge, yardage, photo to chart.

Hosted MCP server `https://crochetzen.com/api/mcp/`, listed in the official MCP registry as `com.crochetzen/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate crochet or knitting gauge** (`tools.mcp_calculate_gauge.get`): Turn a gauge swatch into stitches and rows per inch/cm and per 4 in (10 cm), work out the stitches and rows needed for a target size, and compare the swatch with the gauge a pattern asks for (tighter or looser, and whether to change hook size). Lengths are all in the chosen unit. Works for crochet and knitting. Remind the user to wash and block the swatch before measuring.
- **Estimate yarn yardage** (`tools.mcp_estimate_yardage.get`): Estimate how much yarn a flat rectangular crochet project needs from its finished size, yarn weight and stitch. Returns the estimate, a realistic range (plus or minus 20 percent, tension alone moves real use that much), yards and metres to buy with a margin, and skeins. Give color_shares to split the yardage and skeins per colour. An estimate, not a promise: advise buying one extra skein and checking against a swatch.
- **Plan a crochet blanket** (`tools.mcp_plan_blanket.get`): Plan a blanket: finished size for a standard size (lovey 12x12 in, stroller, baby, crib, lap throw, twin, full/queen, king) or a custom size, the starting chain stitches and the number of rows for the chosen stitch at a typical gauge for the yarn weight (for C2C: blocks across and up instead), the yardage and skeins to buy, and an even split across colours. Typical gauge is a starting point: the user should swatch and recompute with calculate_gauge.

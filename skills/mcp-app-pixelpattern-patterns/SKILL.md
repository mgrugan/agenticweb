# Pixel Pattern craft pattern tools

Match colors to Perler, Hama, Artkal beads and DMC floss; pattern sizes, bead counts and prices.

Hosted MCP server `https://pixelpattern.app/mcp`, listed in the official MCP registry as `app.pixelpattern/patterns`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Pattern size, bead and stitch counts** (`tools.patterns_pattern_size.get`): Number of beads, stitches, squares or blocks for a grid size and craft (up to 300 cells a side), the finished size in cm and inches, pegboards needed (fuse beads: standard 5 mm on 29 × 29 boards, or mini 2.6 mm on 48 × 48 boards) and stacks (Minecraft).
- **Supported crafts, palettes and sizes** (`tools.patterns_list_options.get`): Every craft the pattern maker supports with its palettes (brand and color count), size presets, default color count, cell size and grid and color limits.
- **Printable pattern prices** (`tools.patterns_pattern_prices.get`): Exact prices of the printable PDF patterns (per photo and the 3-photo pack), what is free, the re-download period and the refund policy.
- **How to turn a photo into a pattern** (`tools.patterns_photo_to_pattern_steps.get`): Steps to turn a photo into a bead, cross stitch, crochet, Minecraft or pixel art pattern, with a link to the pattern maker. This server can't receive photos; the link opens the browser tool.

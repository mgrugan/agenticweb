# Measured Size

Bra, swim and underwear sizes from measurements, in each brand's own labels, with its confidence.

Hosted MCP server `https://api.measuredsize.com/mcp`, listed in the official MCP registry as `com.measuredsize/fit`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Bra size from measurements** (`tools.fit_bra_size_from_measurements.get`): Her bra size from her underbust and bust measurements (inches or cm, decimals allowed): her base US size, sister sizes one band each way, the UK size, EU and French sizes where their tables give the whole size, and the usual letter size (S/M/L). Use this when a shopper gives her measurements and wants her size in general. The answer includes a confidence badge and a reason: pass both on with the size. If the measurements are refused, tell her the reason given.
- **Bra size at a brand** (`tools.fit_bra_size_at_brand.get`): Her size at one brand, in that brand's own labels (for example 32E at a UK-lettered brand where her US size is 32DDD), for its band and cup bras and for its letter-sized styles, each with a confidence badge and a reason. Use this when a shopper names a brand. If the brand doesn't carry her size, the answer says so and why (for example its bands start at 34, or its cups stop at DD) and names the closest size it makes (closest_made); pass that on rather than guessing. Use list_bra_brands if the brand isn't found.
- **Brands Measured Size knows** (`tools.fit_list_bra_brands.get`): The brands Measured Size has researched, with their other names, whether they sell band and cup sizes or letter sizes, their cup letters, band and cup ranges, whether their own letter chart is on file, and when their record was last researched. Use it to find a brand's name before the other tools, or to say which brands are covered.

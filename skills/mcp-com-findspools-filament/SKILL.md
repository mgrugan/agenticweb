# FindSpools Filament

Filament shades, price ranges and store counts, country by country, starting with Israel.

Hosted MCP server `https://findspools.com/mcp`, listed in the official MCP registry as `com.findspools/filament`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search filament shades** (`shopping.filament_search_filament.search`): Find filament shades sold in one country by material, finish, color name or hex, and maximum price (in that country's currency). Returns shades with brand, price range and how many stores carry each, plus a FindSpools link per shade and a browse link showing all matching shades side by side. Examples: {"material":"PLA","color":"כתום","max_price":90}; {"country":"AU","hex":"#E8D5B7","material":"PLA"}. Each answer covers one country (`country`). Store names and per-store prices are not returned; they are on the linked FindSpools page.
- **Find closest shades and alternatives** (`shopping.filament_closest_color.get`): Nearest filament shades to a hex color, or alternatives to one shade from other makers. Give `hex` for 'which filament matches this color?', or `product_id` (the `id` from search results) for 'what is like this one, maybe cheaper?'. With a product, the same shade from other makers comes first, and results keep the product's material and finish unless you pass others (`finish: "any"` for every finish). Each result says how good the match is (`match`: same shade, close or similar; `deltaE` is CIEDE2000) and whether its color is measured or the maker's own (`exactColor`) rather than a guess from 

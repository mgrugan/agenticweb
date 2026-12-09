# BrickThrift

LEGO set facts: pieces, minifigures, themes, used-set completeness checklists, instructions links.

Hosted MCP server `https://brickthrift.com/mcp`, listed in the official MCP registry as `com.brickthrift/lego-sets`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a LEGO set by number or name** (`tools.lego_sets_find_set.search`): Which LEGO set is this? Give a set number ("75192", "10179-1", "LEGO 6080") or words of its name or theme ("hogwarts castle", "technic crane"); returns up to 10 catalog sets (number, name, year, theme, pieces, minifigures) with their BrickThrift page and API links, the exact number first. Then use get_set for one set.
- **LEGO themes, or one theme's facts** (`tools.lego_sets_get_theme.get`): Without a slug: the top-level LEGO themes (name, slug, sets, years, how many sub-themes). With a slug: that theme's path, sub-themes, set numbers and years, its BrickThrift page, and its 24 newest sets (search_sets with theme gives all).
- **Find the page listing LEGO items for sale** (`tools.lego_sets_find_lego_listings_page.search`): Get the BrickThrift page that lists the LEGO items eBay sellers currently offer for a set number (for example "75192" or "10179-1") or a few words (for example "millennium falcon", "technic crane"). Returns the page link, not the listings: the page shows them with asking prices and when each was last checked.
- **Find the page of reduced-price LEGO listings** (`tools.lego_sets_find_deals_page.search`): Get the BrickThrift deals page: eBay listings where the seller shows a reduced price, optionally within one category (slugs from list_categories). Returns the page link, not the listings.
- **List BrickThrift's LEGO categories** (`tools.lego_sets_list_categories.get`): The LEGO categories BrickThrift covers, each with its page link, deals page link and a short description.

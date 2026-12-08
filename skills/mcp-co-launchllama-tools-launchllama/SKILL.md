# Launch Llama

Plan and check product launches: launch score, listings, directories, newsletters and launch copy.

Hosted MCP server `https://tools.launchllama.co/mcp/connect`, listed in the official MCP registry as `co.launchllama.tools/launchllama`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`shopping.launchllama_search_products.search`): Search live Launch Llama product listings by keyword with optional category, type, and period filters. Anonymous.
- **Get top products** (`shopping.launchllama_get_top_products.get`): Top N products from the live catalog by upvotes — no keyword required. Optional category, type, and period filters. Anonymous.
- **List categories** (`shopping.launchllama_list_categories.get`): Distinct category labels from the live catalog, usable as category filters. Anonymous.
- **List launch directories** (`shopping.launchllama_list_launch_directories.get`): Browse the vetted Launch Llama directory submission catalog (~610). Filter by category, pricing (Free/Freemium/Paid), min DR, launch_platform. Anonymous.
- **Plan a directory campaign** (`shopping.launchllama_plan_directory_campaign.get`): Sequence a week-by-week directory submission plan (Free by DR first, then Freemium/Paid). Anonymous. Optional url/category/budget. Docs: https://tools.launchllama.co/developers/docs/mcp-tools
- **Get badge HTML snippet** (`shopping.launchllama_get_badge_snippet.get`): Return HTML and markdown Launch badge snippets (tools product page + MCP Shelf companion link) plus docs URL. Pass slug or product_name so the badge links to /products/{slug}. Anonymous.

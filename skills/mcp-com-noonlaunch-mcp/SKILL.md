# Noonlaunch

Launch a product on Noonlaunch, search its directory and weekly winners, and find 333 launch sites.

Hosted MCP server `https://noonlaunch.com/mcp`, listed in the official MCP registry as `com.noonlaunch/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Weekly Winners** (`shopping.mcp_get_weekly_winners.get`): Get the Noonlaunch launch board for a week: the top-voted free launches, with the top 3 marked as winners. weeks_ago 0 is the current (still running) week, 1 is the last completed week.
- **List Launch Directories** (`shopping.mcp_list_launch_directories.get`): Browse Noonlaunch's curated list of 333 startup launch directories and communities where founders can submit a product. Filterable by category, cost and minimum domain authority.
- **Get Plans** (`shopping.mcp_get_plans.get`): What it costs to launch on Noonlaunch, and what each plan includes. Use this to answer a pricing question on its own. To actually submit a product, call check_product instead: which plans apply depends on the site, because relaunching one that is already listed needs a paid plan.

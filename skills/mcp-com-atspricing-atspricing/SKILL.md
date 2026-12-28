# ATS Pricing

Published prices of recruiting, HR, payroll and time clock software, for your company size.

Hosted MCP server `https://atspricing.com/mcp`, listed in the official MCP registry as `com.atspricing/atspricing`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Rank products by price for a company** (`tools.atspricing_rank_by_price.get`): Every product of one kind with a published price that covers a company's size, cheapest first, with the lowest, middle and highest. Good for "what would an ATS cost for 120 people with 2 recruiters". Price only: it says nothing about quality.
- **Rank products that have one feature** (`tools.atspricing_best_for.get`): Products that have one stated feature or suit one job, ranked by the cost of the plan that includes it, with the maker's own words as proof. Use it for questions such as "best time clock with GPS", "payroll that handles tips" or "ATS with texting". Ranked by price, not by quality or tests.
- **Three picks for a company** (`tools.atspricing_pick_three.get`): A short recommendation from published prices: the lowest cost that fits, the next lowest, and the plan that names the most other features, each with its cost, the reason and one thing to watch. Also says what was ruled out and why, or that nothing fits. The rules use price and stated features only, not quality or tests.
- **Check a quote against published prices** (`tools.atspricing_check_quote.get`): Compare a price a vendor has quoted with that vendor's own published plans and with similar products at the same company size. Returns costs often left out, renewal points and questions to ask. Send numbers only, never the customer's name or contract text.

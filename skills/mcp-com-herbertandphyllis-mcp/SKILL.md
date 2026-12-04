# Herbert & Phyllis Kosher Gifts

Kosher gift shop: search, compare, delivery dates, checkout links, tree certificates, free Mishnayos

Hosted MCP server `https://www.herbertandphyllis.com/api/mcp`, listed in the official MCP registry as `com.herbertandphyllis/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search gifts** (`shopping.mcp_search_gifts.search`): Search the kosher gift catalogue. Budget, stock and shipping filters are applied as hard constraints before ranking, so nothing above max_price is ever returned. Returns an empty result with an explanation rather than a nearest-miss when nothing matches.
- **List occasions** (`shopping.mcp_list_occasions.get`): The occasion keys search_gifts accepts, with how many gifts each has. Derived from the products themselves, so it never offers a filter that would return nothing.
- **Recommend gifts** (`shopping.mcp_recommend_gifts.get`): A short ranked shortlist for an occasion and budget. Each entry carries the reason, built only from facts on the product. The shop holds no ratings or reviews, so none are returned.
- **Shop policies** (`shopping.mcp_get_shop_policies.get`): Kosher certification wording, cutoffs and delivery dates, shipping cost, sales tax, policy links, and what this server can and cannot do about payment. Read this before telling a customer anything about certification or delivery. Orders placed by 10am ET on a business day ship the same day from California, and the trays from New York ship the same day if ordered by 1pm ET.
- **Quote trees planted in Israel** (`shopping.mcp_quote_trees.get`): Price for N trees planted in Israel with one dedication certificate, and the optional printed, mailed copy (5). Prices come from the live shop. Trees are not taxed. No key needed.

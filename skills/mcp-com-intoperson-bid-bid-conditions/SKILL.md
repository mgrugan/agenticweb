# Korea Public Bids (나라장터 입찰 참가 조건)

Korean public construction bids (나라장터): notices, entry conditions with source text, eligibility.

Hosted MCP server `https://bid.intoperson.com/mcp`, listed in the official MCP registry as `com.intoperson.bid/bid-conditions`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **공고 찾기** (`tools.bid_conditions_search_notices.search`): Use this when: the user looks for open 나라장터 construction bid notices by words (공고명·발주기관), licence (업종·면허), region (시·도 or 시·군), 추정가격 range or how soon they close. Returns open notices, nearest deadline first, each with its licence and region limits and the page link; total is the whole count, and when more remain next_offset gives the next page (call again with offset = next_offset, same filters). Do not use this when: the user asks whether a given company can enter (use check_eligibility) or about one known notice number (use get_notice).

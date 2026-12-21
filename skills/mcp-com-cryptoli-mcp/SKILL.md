# Cryptoli

Read public crypto platform ratings, reviews, coin data, comparisons, and community content.

Hosted MCP server `https://mcp.cryptoli.com/`, listed in the official MCP registry as `com.cryptoli/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **reviews** (`finance.mcp_reviews.get`): Browse the first page of community reviews in signed-out /reviews order. Omit sort for the latest reviews. reviewRating is the individual author’s displayed rating out of 10. Cite the item URL and pass its slug to get_review for the full review text. commentCount counts public replies at all depths, including nested replies. Anonymous GET /api/feed.
- **complaints** (`finance.mcp_complaints.get`): Read the first page of community complaints in public /complaints order. Sort and status match the website controls. Cite the item URL and pass its slug to get_complaint for the author’s full report and any public official reply. commentCount counts public replies at all depths, including nested replies. Anonymous GET /api/feed.
- **discussions** (`finance.mcp_discussions.get`): Browse the first page of public community discussions in signed-out /discussions order. Omit sort for the latest discussions. Cite the item URL. Pass its slug to get_discussion for the full post and its first public replies. commentCount counts public replies at all depths, including nested replies. Anonymous GET /api/feed.
- **alerts** (`finance.mcp_alerts.get`): Browse the latest public alerts in signed-out /alerts order. Cite the item URL and pass its slug to get_alert for the full alert. Use issuedBy to distinguish a member report, a platform statement, and a Cryptoli alert. Attribute what an issuer reported without treating the report as independent confirmation. commentCount counts public replies at all depths, including nested replies. Anonymous GET /api/feed.
- **polls** (`finance.mcp_polls.get`): Browse the first page of public questions in signed-out /polls order. Omit tab for Latest. Cite an item’s URL and pass its slug to get_poll for the question, choices, and any public results. Anonymous GET /api/polls.

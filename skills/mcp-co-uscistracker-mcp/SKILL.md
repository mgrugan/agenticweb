# Case Tracker

USCIS case status meanings, receipt number decoding and immigration news. Not affiliated with USCIS.

Hosted MCP server `https://uscistracker.co/mcp`, listed in the official MCP registry as `co.uscistracker/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search USCIS Status Guides** (`media.mcp_search_uscis_statuses.search`): Search Case Tracker's primary-source USCIS Status Explorer guides by status phrase, keyword (such as RFE or biometrics), lifecycle phase, or form code to get confirmed meanings and official USCIS citations.
- **Get Immigration Policy News** (`media.mcp_get_immigration_news.get`): Retrieve recent public USCIS and U.S. immigration news articles from Case Tracker's live news feed, optionally filtered by form tag (like N-400 or I-485) or official government sources only.
- **Get Case Tracker Pricing & Supported Forms** (`media.mcp_get_case_tracker_plans.get`): Fetch Case Tracker Free ($0, no ads) and Premium ($5/month or $13 every 3 months) plan limits, automatic hourly/daily polling cadences, privacy policy highlights, and supported USCIS forms.

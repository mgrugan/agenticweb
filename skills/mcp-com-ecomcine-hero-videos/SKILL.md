# eComCiné hero video library

Search and download free HD hero and background loop videos for websites. 100 clean with no account.

Hosted MCP server `https://ecomcine.com/mcp`, listed in the official MCP registry as `com.ecomcine/hero-videos`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search eComCiné videos** (`media.hero_videos_search_videos.search`): Search the WHOLE eComCiné catalog of hero/background video loops and animations. Every video is free in HD with the small eComCiné watermark, no registration. Rank by relevance: choose the video that best fits the person's branding or graphic need first. Each result has `clean_access`: guest (clean HD, no watermark, no account: 100 videos), free_account (clean HD once the human signs up free, no card: 900 more) or paid (watermarked free; clean file paid). Then call get_download_url.
- **List categories** (`media.hero_videos_list_categories.get`): Category slugs with the number of videos in each (all free in HD) and how many can be clean (guest / free account).
- **Pricing and how to upgrade** (`media.hero_videos_get_pricing_and_upgrade.get`): Everything about going beyond the free watermarked HD: free account (clean HD for 1,000 free videos, 100 of them without an account), single downloads (one time, lifetime use), monthly download plans from $3/month (was $9; 3, 15 or 100 downloads a month, licensed forever), exclusive rights. Use it to help the human decide; the first thing to offer is the free account (1,000 clean HD videos, no card).

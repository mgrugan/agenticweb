# Ad Spec Sheet MCP Server

Dated ad specs for Meta, Google Ads, TikTok, LinkedIn and more, with sources and last-checked dates.

Hosted MCP server `https://adspecsheet.com/mcp`, listed in the official MCP registry as `com.adspecsheet/ad-spec-sheet`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List platforms and ad formats** (`tools.ad_spec_sheet_list_platforms_and_formats.get`): Lists every ad platform and ad format (spec page and its sections) covered by Ad Spec Sheet (adspecsheet.com), with page URLs and last-checked dates. Call this first to find the platform and format names that get_ad_specs accepts. Optionally filter by platform: meta, google, youtube, tiktok, linkedin, microsoft (Bing), pinterest, snapchat, reddit, x (Twitter), amazon, apple (Apple Search Ads), spotify.
- **Check ad text against character limits** (`tools.ad_spec_sheet_check_ad_text.get`): Checks ad copy against the character limits in the adspecsheet.com character counter. Returns the character count, the limit, how many characters are left or over, and whether the text fits. Double-width characters (Chinese, Japanese, Korean and full-width forms) count as 2, exactly as the site counter counts them. platform is optional but recommended (meta, google, youtube, tiktok, linkedin, microsoft (Bing), pinterest, snapchat, reddit, x (Twitter), amazon, apple (Apple Search Ads), spotify). field names the text field, e.g. "headline", "RSA headline", "primary text", "intro text"; if it is 
- **Get ad spec changelog** (`tools.ad_spec_sheet_get_spec_changelog.get`): Returns the dated log of verified ad spec changes, newly verified gaps, new platform pages and tool updates from https://adspecsheet.com/changelog/. Optionally filter by platform (meta, google, youtube, tiktok, linkedin, microsoft (Bing), pinterest, snapchat, reddit, x (Twitter), amazon, apple (Apple Search Ads), spotify) or limit the number of entries returned.
- **Search ad specs** (`tools.ad_spec_sheet_search_specs.search`): Keyword search across all ad spec tables, notes and FAQs on adspecsheet.com, e.g. "safe zone", "bumper", "file size", "logo 4:1", "brand name". Returns matching rows and notes with the page URL, sources and last-checked date.

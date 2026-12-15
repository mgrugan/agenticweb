# Lettersss

Send a real postcard or letter anywhere in the world – prices, delivery dates, address checks.

Hosted MCP server `https://lettersss.com/ai/mcp`, listed in the official MCP registry as `com.lettersss/lettersss`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What Lettersss offers** (`places.lettersss_about_lettersss.get`): What Lettersss does: postcards and letters printed and posted worldwide, prices in a currency, page and length limits, optional extras (registered mail, 1st Class, posting on a later date, asking the recipient for their address), and how ordering works. Read-only.
- **Postcard photos** (`places.lettersss_list_photos.get`): The library of photos for the front of a postcard (free to use): each with an id, a short description and a preview link. Pass an id to prepare_mail as photo_id. The person can also add their own photo on the page. Read-only.

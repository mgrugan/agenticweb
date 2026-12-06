# TikTok Video Info (oEmbed)

Get the caption, creator name, thumbnail and embed code for a public TikTok video from its link.

- **Category:** media
- **Website:** https://developers.tiktok.com/doc/embed-videos/
- **API:** https://www.tiktok.com
- **robots.txt:** 28 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Caption, creator, thumbnail and embed code for a TikTok video

`media.tiktok_oembed_embed.get` · `GET /oembed` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `url` | yes | string | `"https://www.tiktok.com/@scout2015/video/6718335390845095173"` |

Example:

```json
{
  "action": "media.tiktok_oembed_embed.get",
  "inputs": {
    "url": "https://www.tiktok.com/@scout2015/video/6718335390845095173"
  }
}
```

## Site map

Crawled 3 page(s) on https://developers.tiktok.com.


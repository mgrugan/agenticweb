# Bluesky Post Embed (oEmbed)

Get the author and ready-made embed code for a public Bluesky post from its link.

- **Category:** media
- **Website:** https://docs.bsky.app/docs/advanced-guides/oembed
- **API:** https://embed.bsky.app
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Author and embed code for a Bluesky post

`media.bluesky_oembed_embed.get` · `GET /oembed` · passed 3/3 live tests, ~282 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `url` | yes | string | `"https://bsky.app/profile/bsky.app/post/3l6oveex3ii2l"` |

Example:

```json
{
  "action": "media.bluesky_oembed_embed.get",
  "inputs": {
    "url": "https://bsky.app/profile/bsky.app/post/3l6oveex3ii2l"
  }
}
```

## Site map

Crawled 0 page(s) on https://docs.bsky.app.


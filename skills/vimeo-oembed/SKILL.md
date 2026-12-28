# Vimeo Video Info (oEmbed)

Get the title, author, duration, thumbnail and embed code for any public Vimeo video from its link.

- **Category:** media
- **Website:** https://developer.vimeo.com/api/oembed/videos
- **API:** https://vimeo.com
- **robots.txt:** 626 rules apply, crawl delay 2s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Title, author, duration, thumbnail and embed code for a Vimeo video

`media.vimeo_oembed_embed.get` · `GET /api/oembed.json` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `url` | yes | string | `"https://vimeo.com/76979871"` |

Example:

```json
{
  "action": "media.vimeo_oembed_embed.get",
  "inputs": {
    "url": "https://vimeo.com/76979871"
  }
}
```

## Site map

Crawled 1 page(s) on https://developer.vimeo.com.
OpenSearch: https://developer.vimeo.com/search/opensearch.xml


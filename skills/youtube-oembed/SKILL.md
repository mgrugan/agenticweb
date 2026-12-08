# YouTube Video Info (oEmbed)

Get the title, channel name, thumbnail and embed code of any public YouTube video from its link.

- **Category:** media
- **Website:** https://oembed.com/
- **API:** https://www.youtube.com
- **robots.txt:** 21 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Title, channel and thumbnail of a YouTube video

`media.youtube_oembed_video.get` · `GET /oembed` · passed 3/3 live tests, ~82 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `url` | yes | string | `"https://www.youtube.com/watch?v=jNQXAC9IVRw"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "media.youtube_oembed_video.get",
  "inputs": {
    "url": "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    "format": "json"
  }
}
```

## Site map

Crawled 2 page(s) on https://oembed.com.


# Spotify Embed Info (oEmbed)

Get the title, cover image and embed player code for a Spotify track, album, playlist or podcast episode from its link.

- **Category:** media
- **Website:** https://developer.spotify.com/documentation/embeds/reference/oembed
- **API:** https://open.spotify.com
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Title, cover image and embed code for a Spotify link

`media.spotify_oembed_embed.get` · `GET /oembed` · passed 3/3 live tests, ~167 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `url` | yes | string | `"https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT"` |

Example:

```json
{
  "action": "media.spotify_oembed_embed.get",
  "inputs": {
    "url": "https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT"
  }
}
```

## Site map

Crawled 3 page(s) on https://developer.spotify.com.
Forms found: 1 (0 search).
Publishes llms.txt.


# Fontshare Free Fonts

Browse Fontshare's catalogue of professional-grade fonts that are free for commercial use, with their styles, designers and tags.

- **Category:** media
- **Website:** https://www.fontshare.com/
- **API:** https://api.fontshare.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### List free fonts with styles, designers and tags

`media.fontshare_fonts.list` · `GET /v2/fonts` · passed 3/3 live tests, ~149 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `3` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "media.fontshare_fonts.list",
  "inputs": {
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://www.fontshare.com.


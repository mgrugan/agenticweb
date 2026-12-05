# LibriVox (free public-domain audiobooks)

Find free public-domain audiobooks read by volunteers, by title or author, with descriptions, running time, language and download links.

- **Category:** media
- **Website:** https://librivox.org/api/info
- **API:** https://librivox.org
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search audiobooks by title or author

`media.us_librivox_audiobooks.list` · `GET /api/feed/audiobooks` · passed 3/3 live tests, ~168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |
| `limit` | no | integer | `5` |
| `title` | no | string |  |
| `author` | no | string |  |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "media.us_librivox_audiobooks.list",
  "inputs": {
    "format": "json",
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://librivox.org.


# SMK Open (National Gallery of Denmark)

Search the National Gallery of Denmark's artworks, many with free public-domain images, by artist, title or subject.

- **Category:** media
- **Website:** https://www.smk.dk/en/article/smk-api/
- **API:** https://api.smk.dk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search artworks by keyword

`media.dk_smk_open_art.get` · `GET /api/v1/art/search/` · passed 3/3 live tests, ~167 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keys` | yes | string | `"hammershoi"` |
| `offset` | yes | integer | `0` |
| `rows` | no | integer | `5` |

Example:

```json
{
  "action": "media.dk_smk_open_art.get",
  "inputs": {
    "keys": "hammershoi",
    "offset": 0,
    "rows": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://www.smk.dk.


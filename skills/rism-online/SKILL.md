# RISM Online (music manuscripts and prints)

Search over a million historical music manuscripts and printed scores held in libraries worldwide.

- **Category:** media
- **Website:** https://rism.online
- **API:** https://rism.online
- **robots.txt:** 17 rules apply, crawl delay 5s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search music sources by keyword

`media.rism_online_music.search` · `GET /search` · passed 3/3 live tests, ~359 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"bach cantata"` |
| `rows` | yes | integer | `20` |

Example:

```json
{
  "action": "media.rism_online_music.search",
  "inputs": {
    "q": "bach cantata",
    "rows": 20
  }
}
```

## Site map

Crawled 1 page(s) on https://rism.online.


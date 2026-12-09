# Apple Top Charts

Today's most popular apps, albums, songs, podcasts and books on Apple's stores in any country.

- **Category:** media
- **Website:** https://rss.marketingtools.apple.com/
- **API:** https://rss.marketingtools.apple.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Top podcast shows on Apple Podcasts in a country

`media.apple_top_charts_podcasts.get` · `GET /api/v2/{country}/podcasts/top/{limit}/podcasts.json` · passed 3/3 live tests, ~746 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | yes | string | `"us"` |
| `limit` | yes | integer | `10` |

Example:

```json
{
  "action": "media.apple_top_charts_podcasts.get",
  "inputs": {
    "country": "us",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://rss.marketingtools.apple.com.

## Not used

- `/api/v2/{country}/apps/{chart}/{limit}/apps.json`: needs too many specific identifiers
- `/api/v2/{country}/music/most-played/{limit}/{kind}.json`: needs too many specific identifiers
- `/api/v2/{country}/books/{chart}/{limit}/books.json`: needs too many specific identifiers


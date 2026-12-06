# Bragg-Mitchell Mansion

The official website of Bragg-Mitchell Mansion: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://braggmitchellmansion.com
- **API:** https://braggmitchellmansion.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bragg-Mitchell Mansion

`places.usmuseum_braggmitche_news.search` · `GET /posts` · passed 3/3 live tests, ~4452 ms

Latest news, announcements and notices published on the official website of Bragg-Mitchell Mansion, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_braggmitche_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://braggmitchellmansion.com.

## Not used

- `/pages`: failed live test: timeout
- `/search`: failed live test: timeout


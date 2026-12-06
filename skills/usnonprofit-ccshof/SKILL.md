# Cherokee County Sports Hall of Fame

The official website of Cherokee County Sports Hall of Fame: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ccshof.net
- **API:** https://www.ccshof.net/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cherokee County Sports Hall of Fame

`social.usnonprofit_ccshof_news.search` · `GET /posts` · passed 3/3 live tests, ~4549 ms

Latest news, announcements and notices published on the official website of Cherokee County Sports Hall of Fame, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ccshof_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cherokee County Sports Hall of Fame

`social.usnonprofit_ccshof_search.search` · `GET /search` · passed 3/3 live tests, ~2635 ms

Search all news and pages on the official website of Cherokee County Sports Hall of Fame and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"chris"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ccshof_search.search",
  "inputs": {
    "search": "chris",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ccshof.net.

## Not used

- `/pages`: failed live test: timeout


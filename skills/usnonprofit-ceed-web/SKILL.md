# Center for Environmental Economic Development

The official website of Center for Environmental Economic Development: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ceed-web.org
- **API:** https://ceed-web.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Center for Environmental Economic Development

`social.usnonprofit_ceed_web_news.search` · `GET /posts` · passed 3/3 live tests, ~3560 ms

Latest news, announcements and notices published on the official website of Center for Environmental Economic Development, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ceed_web_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Center for Environmental Economi…

`social.usnonprofit_ceed_web_search.search` · `GET /search` · passed 3/3 live tests, ~1922 ms

Search all news and pages on the official website of Center for Environmental Economic Development and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ceed_web_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ceed-web.org.

## Not used

- `/pages`: failed live test: timeout


# The 19th

The official website of The 19th: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://19thnews.org
- **API:** https://19thnews.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The 19th

`social.usnonprofit_19thnews_news.search` · `GET /posts` · passed 3/3 live tests, ~1881 ms

Latest news, announcements and notices published on the official website of The 19th, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_19thnews_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://19thnews.org.

## Not used

- `/pages`: failed live test: HTTP 429
- `/search`: failed live test: HTTP 429


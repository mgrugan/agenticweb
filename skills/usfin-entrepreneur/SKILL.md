# Entrepreneur

The official website of Entrepreneur: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.entrepreneur.com
- **API:** https://www.entrepreneur.com/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Entrepreneur

`finance.usfin_entrepreneur_news.search` · `GET /posts` · passed 3/3 live tests, ~548 ms

Latest news, announcements and notices published on the official website of Entrepreneur, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_entrepreneur_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.entrepreneur.com.
Publishes llms.txt.

## Not used

- `/pages`: failed live test: HTTP 404
- `/search`: failed live test: HTTP 404


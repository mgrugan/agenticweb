# Deerwood Bank

The official website of Deerwood Bank (Waite Park, MN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://deerwoodbank.com
- **API:** https://deerwoodbank.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 5s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Deerwood Bank

`finance.usbank_deerwoodbank_news.search` · `GET /posts` · passed 3/3 live tests, ~3619 ms

Latest news, announcements and notices published on the official website of Deerwood Bank (Waite Park, MN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_deerwoodbank_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://deerwoodbank.com.

## Not used

- `/pages`: failed live test: HTTP 403
- `/search`: failed live test: HTTP 403


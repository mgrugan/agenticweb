# Associated Universities, Inc.

The official website of Associated Universities, Inc.: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://aui.edu
- **API:** https://aui.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Associated Universities, Inc

`social.usnonprofit_aui_news.search` · `GET /posts` · passed 3/3 live tests, ~3972 ms

Latest news, announcements and notices published on the official website of Associated Universities, Inc., newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aui_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Associated Universities, Inc

`social.usnonprofit_aui_search.search` · `GET /search` · passed 3/3 live tests, ~2922 ms

Search all news and pages on the official website of Associated Universities, Inc. and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"transition"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aui_search.search",
  "inputs": {
    "search": "transition",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://aui.edu.

## Not used

- `/pages`: failed live test: HTTP 504


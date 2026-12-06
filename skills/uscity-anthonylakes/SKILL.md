# Anthony Lakes

The official website of Anthony Lakes: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.anthonylakes.com
- **API:** https://www.anthonylakes.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Anthony Lakes

`government.uscity_anthonylakes_news.search` · `GET /posts` · passed 3/3 live tests, ~4496 ms

Latest news, announcements and notices published on the official website of Anthony Lakes, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_anthonylakes_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Anthony Lakes

`government.uscity_anthonylakes_search.search` · `GET /search` · passed 3/3 live tests, ~2576 ms

Search all news and pages on the official website of Anthony Lakes and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thursday"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_anthonylakes_search.search",
  "inputs": {
    "search": "thursday",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.anthonylakes.com.

## Not used

- `/pages`: failed live test: timeout


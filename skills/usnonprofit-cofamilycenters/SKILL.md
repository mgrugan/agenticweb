# Family Resource Center Association

The official website of Family Resource Center Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.cofamilycenters.org
- **API:** https://www.cofamilycenters.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Family Resource Center Association

`social.usnonprofit_cofamily_news.search` · `GET /posts` · passed 3/3 live tests, ~3572 ms

Latest news, announcements and notices published on the official website of Family Resource Center Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cofamily_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Family Resource Center Association

`social.usnonprofit_cofamily_search.search` · `GET /search` · passed 3/3 live tests, ~2441 ms

Search all news and pages on the official website of Family Resource Center Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"commitment"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cofamily_search.search",
  "inputs": {
    "search": "commitment",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cofamilycenters.org.
Publishes llms.txt.

## Not used

- `/pages`: failed live test: HTTP 429


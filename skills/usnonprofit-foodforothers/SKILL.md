# Food for Others

The official website of Food for Others: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://foodforothers.org
- **API:** https://foodforothers.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 300s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Food for Others

`social.usnonprofit_foodforo_news.search` · `GET /posts` · passed 3/3 live tests, ~1077 ms

Latest news, announcements and notices published on the official website of Food for Others, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_foodforo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Food for Others

`social.usnonprofit_foodforo_pages.search` · `GET /pages` · passed 3/3 live tests, ~1521 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Food for Others.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_foodforo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Food for Others

`social.usnonprofit_foodforo_search.search` · `GET /search` · passed 3/3 live tests, ~868 ms

Search all news and pages on the official website of Food for Others and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"community"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_foodforo_search.search",
  "inputs": {
    "search": "community",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://foodforothers.org.


# Saint Patrick's Seminary and University

The official website of Saint Patrick's Seminary and University: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://stpsu.edu
- **API:** https://stpsu.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Saint Patrick's Seminary and University

`social.usnonprofit_stpsu_news.search` · `GET /posts` · passed 3/3 live tests, ~916 ms

Latest news, announcements and notices published on the official website of Saint Patrick's Seminary and University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_stpsu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Saint Patrick's Seminary and University

`social.usnonprofit_stpsu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1305 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Saint Patrick's Seminary and University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_stpsu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Saint Patrick's Seminary and Uni…

`social.usnonprofit_stpsu_search.search` · `GET /search` · passed 3/3 live tests, ~2522 ms

Search all news and pages on the official website of Saint Patrick's Seminary and University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"cunningham"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_stpsu_search.search",
  "inputs": {
    "search": "cunningham",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://stpsu.edu.


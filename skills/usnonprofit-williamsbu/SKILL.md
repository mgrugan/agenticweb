# Williams Baptist University

The official website of Williams Baptist University: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.williamsbu.edu
- **API:** https://www.williamsbu.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Williams Baptist University

`social.usnonprofit_williams_news.search` · `GET /posts` · passed 3/3 live tests, ~2546 ms

Latest news, announcements and notices published on the official website of Williams Baptist University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_williams_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Williams Baptist University

`social.usnonprofit_williams_pages.search` · `GET /pages` · passed 3/3 live tests, ~2566 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Williams Baptist University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_williams_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Williams Baptist University

`social.usnonprofit_williams_search.search` · `GET /search` · passed 3/3 live tests, ~3726 ms

Search all news and pages on the official website of Williams Baptist University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"williams"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_williams_search.search",
  "inputs": {
    "search": "williams",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.williamsbu.edu.


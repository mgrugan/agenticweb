# North Park University

The official website of North Park University: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.northpark.edu
- **API:** https://www.northpark.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from North Park University

`social.usnonprofit_northpar_news.search` · `GET /posts` · passed 3/3 live tests, ~916 ms

Latest news, announcements and notices published on the official website of North Park University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_northpar_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of North Park University

`social.usnonprofit_northpar_pages.search` · `GET /pages` · passed 3/3 live tests, ~1484 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of North Park University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_northpar_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of North Park University

`social.usnonprofit_northpar_search.search` · `GET /search` · passed 3/3 live tests, ~1393 ms

Search all news and pages on the official website of North Park University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"educator"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_northpar_search.search",
  "inputs": {
    "search": "educator",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.northpark.edu.


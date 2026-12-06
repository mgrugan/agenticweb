# Notre Dame of Maryland University

The official website of Notre Dame of Maryland University: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ndm.edu
- **API:** https://ndm.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Notre Dame of Maryland University

`social.usnonprofit_ndm_news.search` · `GET /posts` · passed 3/3 live tests, ~1257 ms

Latest news, announcements and notices published on the official website of Notre Dame of Maryland University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ndm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Notre Dame of Maryland University

`social.usnonprofit_ndm_pages.search` · `GET /pages` · passed 3/3 live tests, ~1493 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Notre Dame of Maryland University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ndm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Notre Dame of Maryland University

`social.usnonprofit_ndm_search.search` · `GET /search` · passed 3/3 live tests, ~1447 ms

Search all news and pages on the official website of Notre Dame of Maryland University and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"basketball"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ndm_search.search",
  "inputs": {
    "search": "basketball",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ndm.edu.


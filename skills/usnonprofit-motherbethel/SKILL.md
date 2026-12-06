# Mother Bethel A.M.E. Church

The official website of Mother Bethel A.M.E. Church: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://motherbethel.org
- **API:** https://motherbethel.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mother Bethel A.M.E. Church

`social.usnonprofit_motherbe_news.search` · `GET /posts` · passed 3/3 live tests, ~1763 ms

Latest news, announcements and notices published on the official website of Mother Bethel A.M.E. Church, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_motherbe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mother Bethel A.M.E. Church

`social.usnonprofit_motherbe_pages.search` · `GET /pages` · passed 3/3 live tests, ~1971 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mother Bethel A.M.E. Church.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_motherbe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mother Bethel A.M.E. Church

`social.usnonprofit_motherbe_search.search` · `GET /search` · passed 3/3 live tests, ~628 ms

Search all news and pages on the official website of Mother Bethel A.M.E. Church and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"november"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_motherbe_search.search",
  "inputs": {
    "search": "november",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://motherbethel.org.


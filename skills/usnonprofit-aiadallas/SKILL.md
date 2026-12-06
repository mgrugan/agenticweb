# AIA Dallas

The official website of AIA Dallas: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aiadallas.org
- **API:** https://www.aiadallas.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from AIA Dallas

`social.usnonprofit_aiadalla_news.search` · `GET /posts` · passed 3/3 live tests, ~498 ms

Latest news, announcements and notices published on the official website of AIA Dallas, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aiadalla_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of AIA Dallas

`social.usnonprofit_aiadalla_pages.search` · `GET /pages` · passed 3/3 live tests, ~889 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of AIA Dallas.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aiadalla_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of AIA Dallas

`social.usnonprofit_aiadalla_search.search` · `GET /search` · passed 3/3 live tests, ~1207 ms

Search all news and pages on the official website of AIA Dallas and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"remembrance"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aiadalla_search.search",
  "inputs": {
    "search": "remembrance",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aiadallas.org.


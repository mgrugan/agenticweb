# Southwestern Baptist Theological Seminary

The official website of Southwestern Baptist Theological Seminary: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://swbts.edu
- **API:** https://swbts.edu/wp-json/wp/v2
- **robots.txt:** 18 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Southwestern Baptist Theological Seminary

`social.usnonprofit_swbts_news.search` · `GET /posts` · passed 3/3 live tests, ~1568 ms

Latest news, announcements and notices published on the official website of Southwestern Baptist Theological Seminary, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_swbts_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Southwestern Baptist Theological Seminary

`social.usnonprofit_swbts_pages.search` · `GET /pages` · passed 3/3 live tests, ~1545 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Southwestern Baptist Theological Seminary.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_swbts_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Southwestern Baptist Theological…

`social.usnonprofit_swbts_search.search` · `GET /search` · passed 3/3 live tests, ~576 ms

Search all news and pages on the official website of Southwestern Baptist Theological Seminary and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"southwestern"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_swbts_search.search",
  "inputs": {
    "search": "southwestern",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://swbts.edu.


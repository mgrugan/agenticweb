# Bay Area Christian Church

The official website of Bay Area Christian Church: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://bacc.cc
- **API:** https://bacc.cc/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bay Area Christian Church

`social.usnonprofit_bacc_cc_news.search` · `GET /posts` · passed 3/3 live tests, ~1781 ms

Latest news, announcements and notices published on the official website of Bay Area Christian Church, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bacc_cc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bay Area Christian Church

`social.usnonprofit_bacc_cc_pages.search` · `GET /pages` · passed 3/3 live tests, ~3002 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bay Area Christian Church.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bacc_cc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bay Area Christian Church

`social.usnonprofit_bacc_cc_search.search` · `GET /search` · passed 3/3 live tests, ~2996 ms

Search all news and pages on the official website of Bay Area Christian Church and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"church"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bacc_cc_search.search",
  "inputs": {
    "search": "church",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bacc.cc.


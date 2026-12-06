# Ralph M. Parsons Foundation

The official website of Ralph M. Parsons Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.rmpf.org
- **API:** https://www.rmpf.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ralph M. Parsons Foundation

`social.usnonprofit_rmpf_news.search` · `GET /posts` · passed 3/3 live tests, ~1082 ms

Latest news, announcements and notices published on the official website of Ralph M. Parsons Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rmpf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ralph M. Parsons Foundation

`social.usnonprofit_rmpf_pages.search` · `GET /pages` · passed 3/3 live tests, ~1054 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ralph M. Parsons Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rmpf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ralph M. Parsons Foundation

`social.usnonprofit_rmpf_search.search` · `GET /search` · passed 3/3 live tests, ~1085 ms

Search all news and pages on the official website of Ralph M. Parsons Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"appointment"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_rmpf_search.search",
  "inputs": {
    "search": "appointment",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.rmpf.org.


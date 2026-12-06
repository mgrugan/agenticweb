# St. Bernard Project

The official website of St. Bernard Project: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.sbpusa.org
- **API:** https://www.sbpusa.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from St. Bernard Project

`social.usnonprofit_sbpusa_news.search` · `GET /posts` · passed 3/3 live tests, ~1681 ms

Latest news, announcements and notices published on the official website of St. Bernard Project, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sbpusa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of St. Bernard Project

`social.usnonprofit_sbpusa_pages.search` · `GET /pages` · passed 3/3 live tests, ~1100 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of St. Bernard Project.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sbpusa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of St. Bernard Project

`social.usnonprofit_sbpusa_search.search` · `GET /search` · passed 3/3 live tests, ~1533 ms

Search all news and pages on the official website of St. Bernard Project and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"implementing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sbpusa_search.search",
  "inputs": {
    "search": "implementing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sbpusa.org.


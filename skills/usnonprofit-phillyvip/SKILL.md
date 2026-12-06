# Philadelphia Volunteers for the Indigent Program

The official website of Philadelphia Volunteers for the Indigent Program: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://phillyvip.org
- **API:** https://phillyvip.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Philadelphia Volunteers for the Indigent P…

`social.usnonprofit_phillyvi_news.search` · `GET /posts` · passed 3/3 live tests, ~1110 ms

Latest news, announcements and notices published on the official website of Philadelphia Volunteers for the Indigent Program, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_phillyvi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Philadelphia Volunteers for the Indigen…

`social.usnonprofit_phillyvi_pages.search` · `GET /pages` · passed 3/3 live tests, ~542 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Philadelphia Volunteers for the Indigent Program.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_phillyvi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Philadelphia Volunteers for the …

`social.usnonprofit_phillyvi_search.search` · `GET /search` · passed 3/3 live tests, ~518 ms

Search all news and pages on the official website of Philadelphia Volunteers for the Indigent Program and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebrates"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_phillyvi_search.search",
  "inputs": {
    "search": "celebrates",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://phillyvip.org.


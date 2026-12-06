# Focus On Renewal Sto-Rox Neighborhood Corporation

The official website of Focus On Renewal Sto-Rox Neighborhood Corporation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://forstorox.org
- **API:** https://forstorox.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Focus On Renewal Sto-Rox Neighborhood Corp…

`social.usnonprofit_forstoro_news.search` · `GET /posts` · passed 3/3 live tests, ~2009 ms

Latest news, announcements and notices published on the official website of Focus On Renewal Sto-Rox Neighborhood Corporation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_forstoro_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Focus On Renewal Sto-Rox Neighborhood C…

`social.usnonprofit_forstoro_pages.search` · `GET /pages` · passed 3/3 live tests, ~2251 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Focus On Renewal Sto-Rox Neighborhood Corporation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_forstoro_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Focus On Renewal Sto-Rox Neighbo…

`social.usnonprofit_forstoro_search.search` · `GET /search` · passed 3/3 live tests, ~2219 ms

Search all news and pages on the official website of Focus On Renewal Sto-Rox Neighborhood Corporation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"receives"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_forstoro_search.search",
  "inputs": {
    "search": "receives",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://forstorox.org.


# Center on Race, Poverty & the Environment

The official website of Center on Race, Poverty & the Environment: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://crpe-ej.org
- **API:** https://crpe-ej.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Center on Race, Poverty & the Environment

`social.usnonprofit_crpe_ej_news.search` · `GET /posts` · passed 3/3 live tests, ~477 ms

Latest news, announcements and notices published on the official website of Center on Race, Poverty & the Environment, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_crpe_ej_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Center on Race, Poverty & the Environment

`social.usnonprofit_crpe_ej_pages.search` · `GET /pages` · passed 3/3 live tests, ~797 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Center on Race, Poverty & the Environment.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_crpe_ej_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Center on Race, Poverty & the En…

`social.usnonprofit_crpe_ej_search.search` · `GET /search` · passed 3/3 live tests, ~828 ms

Search all news and pages on the official website of Center on Race, Poverty & the Environment and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"communities"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_crpe_ej_search.search",
  "inputs": {
    "search": "communities",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://crpe-ej.org.


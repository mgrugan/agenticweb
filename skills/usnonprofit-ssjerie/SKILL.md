# Sisters of St. Joseph of Northwestern Pennsylvania

The official website of Sisters of St. Joseph of Northwestern Pennsylvania: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ssjerie.org
- **API:** https://ssjerie.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sisters of St. Joseph of Northwestern Penn…

`social.usnonprofit_ssjerie_news.search` · `GET /posts` · passed 3/3 live tests, ~826 ms

Latest news, announcements and notices published on the official website of Sisters of St. Joseph of Northwestern Pennsylvania, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ssjerie_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sisters of St. Joseph of Northwestern P…

`social.usnonprofit_ssjerie_pages.search` · `GET /pages` · passed 3/3 live tests, ~2471 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sisters of St. Joseph of Northwestern Pennsylvania.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ssjerie_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sisters of St. Joseph of Northwe…

`social.usnonprofit_ssjerie_search.search` · `GET /search` · passed 3/3 live tests, ~480 ms

Search all news and pages on the official website of Sisters of St. Joseph of Northwestern Pennsylvania and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thanksgiving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ssjerie_search.search",
  "inputs": {
    "search": "thanksgiving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ssjerie.org.


# Sisters of Charity of Saint Vincent de Paul of New York

The official website of Sisters of Charity of Saint Vincent de Paul of New York: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://scny.org
- **API:** https://scny.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sisters of Charity of Saint Vincent de Pau…

`social.usnonprofit_scny_news.search` · `GET /posts` · passed 3/3 live tests, ~8737 ms

Latest news, announcements and notices published on the official website of Sisters of Charity of Saint Vincent de Paul of New York, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_scny_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sisters of Charity of Saint Vincent de …

`social.usnonprofit_scny_pages.search` · `GET /pages` · passed 3/3 live tests, ~6200 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sisters of Charity of Saint Vincent de Paul of New York.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_scny_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sisters of Charity of Saint Vinc…

`social.usnonprofit_scny_search.search` · `GET /search` · passed 3/3 live tests, ~3617 ms

Search all news and pages on the official website of Sisters of Charity of Saint Vincent de Paul of New York and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"borders"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_scny_search.search",
  "inputs": {
    "search": "borders",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://scny.org.


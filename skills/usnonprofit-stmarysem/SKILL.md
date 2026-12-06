# Saint Mary Seminary and Graduate School of Theology

The official website of Saint Mary Seminary and Graduate School of Theology: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://stmarysem.edu
- **API:** https://stmarysem.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Saint Mary Seminary and Graduate School of…

`social.usnonprofit_stmaryse_news.search` · `GET /posts` · passed 3/3 live tests, ~801 ms

Latest news, announcements and notices published on the official website of Saint Mary Seminary and Graduate School of Theology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_stmaryse_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Saint Mary Seminary and Graduate School…

`social.usnonprofit_stmaryse_pages.search` · `GET /pages` · passed 3/3 live tests, ~1172 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Saint Mary Seminary and Graduate School of Theology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_stmaryse_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Saint Mary Seminary and Graduate…

`social.usnonprofit_stmaryse_search.search` · `GET /search` · passed 3/3 live tests, ~1154 ms

Search all news and pages on the official website of Saint Mary Seminary and Graduate School of Theology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"commencement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_stmaryse_search.search",
  "inputs": {
    "search": "commencement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://stmarysem.edu.
Publishes llms.txt.


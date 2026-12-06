# Catholic Charities of the Archdiocese of Galveston-Houston

The official website of Catholic Charities of the Archdiocese of Galveston-Houston: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://catholiccharities.org
- **API:** https://catholiccharities.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Catholic Charities of the Archdiocese of G…

`social.usnonprofit_catholic_news.search` · `GET /posts` · passed 3/3 live tests, ~1918 ms

Latest news, announcements and notices published on the official website of Catholic Charities of the Archdiocese of Galveston-Houston, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_catholic_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Catholic Charities of the Archdiocese o…

`social.usnonprofit_catholic_pages.search` · `GET /pages` · passed 3/3 live tests, ~1759 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Catholic Charities of the Archdiocese of Galveston-Houston.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_catholic_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Catholic Charities of the Archdi…

`social.usnonprofit_catholic_search.search` · `GET /search` · passed 3/3 live tests, ~1115 ms

Search all news and pages on the official website of Catholic Charities of the Archdiocese of Galveston-Houston and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"opportunity"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_catholic_search.search",
  "inputs": {
    "search": "opportunity",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://catholiccharities.org.
Publishes llms.txt.


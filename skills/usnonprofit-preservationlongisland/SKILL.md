# Society for the Preservation of Long Island Antiquities

The official website of Society for the Preservation of Long Island Antiquities: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://preservationlongisland.org
- **API:** https://preservationlongisland.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Society for the Preservation of Long Islan…

`social.usnonprofit_preserva_news.search` · `GET /posts` · passed 3/3 live tests, ~1604 ms

Latest news, announcements and notices published on the official website of Society for the Preservation of Long Island Antiquities, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_preserva_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Society for the Preservation of Long Is…

`social.usnonprofit_preserva_pages.search` · `GET /pages` · passed 3/3 live tests, ~3399 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Society for the Preservation of Long Island Antiquities.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_preserva_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Society for the Preservation of …

`social.usnonprofit_preserva_search.search` · `GET /search` · passed 3/3 live tests, ~1525 ms

Search all news and pages on the official website of Society for the Preservation of Long Island Antiquities and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"annual"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_preserva_search.search",
  "inputs": {
    "search": "annual",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://preservationlongisland.org.


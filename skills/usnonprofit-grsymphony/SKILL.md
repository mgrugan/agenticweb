# Grand Rapids Symphony

The official website of Grand Rapids Symphony: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.grsymphony.org
- **API:** https://www.grsymphony.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Grand Rapids Symphony

`social.usnonprofit_grsympho_news.search` · `GET /posts` · passed 3/3 live tests, ~1155 ms

Latest news, announcements and notices published on the official website of Grand Rapids Symphony, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_grsympho_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Grand Rapids Symphony

`social.usnonprofit_grsympho_pages.search` · `GET /pages` · passed 3/3 live tests, ~1143 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Grand Rapids Symphony.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_grsympho_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Grand Rapids Symphony

`social.usnonprofit_grsympho_search.search` · `GET /search` · passed 3/3 live tests, ~1194 ms

Search all news and pages on the official website of Grand Rapids Symphony and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"concertmaster"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_grsympho_search.search",
  "inputs": {
    "search": "concertmaster",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.grsymphony.org.


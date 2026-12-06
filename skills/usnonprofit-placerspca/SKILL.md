# Placer SPCA

The official website of Placer SPCA: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.placerspca.org
- **API:** https://www.placerspca.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Placer SPCA

`social.usnonprofit_placersp_news.search` · `GET /posts` · passed 3/3 live tests, ~2191 ms

Latest news, announcements and notices published on the official website of Placer SPCA, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_placersp_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Placer SPCA

`social.usnonprofit_placersp_pages.search` · `GET /pages` · passed 3/3 live tests, ~1261 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Placer SPCA.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_placersp_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Placer SPCA

`social.usnonprofit_placersp_search.search` · `GET /search` · passed 3/3 live tests, ~1285 ms

Search all news and pages on the official website of Placer SPCA and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"gizmo"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_placersp_search.search",
  "inputs": {
    "search": "gizmo",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.placerspca.org.


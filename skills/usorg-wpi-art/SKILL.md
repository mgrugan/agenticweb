# Wildenstein Plattner Institute

The official website of Wildenstein Plattner Institute: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://wpi.art
- **API:** https://wpi.art/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Wildenstein Plattner Institute

`business.usorg_wpi_art_news.search` · `GET /posts` · passed 3/3 live tests, ~725 ms

Latest news, announcements and notices published on the official website of Wildenstein Plattner Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_wpi_art_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Wildenstein Plattner Institute

`business.usorg_wpi_art_pages.search` · `GET /pages` · passed 3/3 live tests, ~1546 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Wildenstein Plattner Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_wpi_art_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Wildenstein Plattner Institute

`business.usorg_wpi_art_search.search` · `GET /search` · passed 3/3 live tests, ~1253 ms

Search all news and pages on the official website of Wildenstein Plattner Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"impressionism"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_wpi_art_search.search",
  "inputs": {
    "search": "impressionism",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wpi.art.


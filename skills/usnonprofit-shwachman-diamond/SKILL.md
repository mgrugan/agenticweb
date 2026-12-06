# Shwachman Diamond Syndrome Foundation

The official website of Shwachman Diamond Syndrome Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://shwachman-diamond.org
- **API:** https://shwachman-diamond.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Shwachman Diamond Syndrome Foundation

`social.usnonprofit_shwachma_news.search` · `GET /posts` · passed 3/3 live tests, ~1050 ms

Latest news, announcements and notices published on the official website of Shwachman Diamond Syndrome Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_shwachma_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Shwachman Diamond Syndrome Foundation

`social.usnonprofit_shwachma_pages.search` · `GET /pages` · passed 3/3 live tests, ~819 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Shwachman Diamond Syndrome Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_shwachma_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Shwachman Diamond Syndrome Found…

`social.usnonprofit_shwachma_search.search` · `GET /search` · passed 3/3 live tests, ~1137 ms

Search all news and pages on the official website of Shwachman Diamond Syndrome Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"foundation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_shwachma_search.search",
  "inputs": {
    "search": "foundation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://shwachman-diamond.org.
Publishes llms.txt.


# Legacy Youth Tennis and Education

The official website of Legacy Youth Tennis and Education: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://legacyyte.org
- **API:** https://legacyyte.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Legacy Youth Tennis and Education

`social.usnonprofit_legacyyt_news.search` · `GET /posts` · passed 3/3 live tests, ~1888 ms

Latest news, announcements and notices published on the official website of Legacy Youth Tennis and Education, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_legacyyt_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Legacy Youth Tennis and Education

`social.usnonprofit_legacyyt_pages.search` · `GET /pages` · passed 3/3 live tests, ~2420 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Legacy Youth Tennis and Education.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_legacyyt_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Legacy Youth Tennis and Education

`social.usnonprofit_legacyyt_search.search` · `GET /search` · passed 3/3 live tests, ~1536 ms

Search all news and pages on the official website of Legacy Youth Tennis and Education and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"legacy"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_legacyyt_search.search",
  "inputs": {
    "search": "legacy",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://legacyyte.org.


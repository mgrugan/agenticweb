# Society of Woman Geographers

The official website of Society of Woman Geographers: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://iswg.org
- **API:** https://iswg.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Society of Woman Geographers

`social.usnonprofit_iswg_news.search` · `GET /posts` · passed 3/3 live tests, ~1431 ms

Latest news, announcements and notices published on the official website of Society of Woman Geographers, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iswg_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Society of Woman Geographers

`social.usnonprofit_iswg_pages.search` · `GET /pages` · passed 3/3 live tests, ~882 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Society of Woman Geographers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iswg_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Society of Woman Geographers

`social.usnonprofit_iswg_search.search` · `GET /search` · passed 3/3 live tests, ~1126 ms

Search all news and pages on the official website of Society of Woman Geographers and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"report"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_iswg_search.search",
  "inputs": {
    "search": "report",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://iswg.org.


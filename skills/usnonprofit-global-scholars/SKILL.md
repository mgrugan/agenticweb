# Global Scholars

The official website of Global Scholars: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://global-scholars.org
- **API:** https://global-scholars.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Global Scholars

`social.usnonprofit_global_s_news.search` · `GET /posts` · passed 3/3 live tests, ~2484 ms

Latest news, announcements and notices published on the official website of Global Scholars, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_global_s_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Global Scholars

`social.usnonprofit_global_s_pages.search` · `GET /pages` · passed 3/3 live tests, ~2057 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Global Scholars.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_global_s_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Global Scholars

`social.usnonprofit_global_s_search.search` · `GET /search` · passed 3/3 live tests, ~371 ms

Search all news and pages on the official website of Global Scholars and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"student"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_global_s_search.search",
  "inputs": {
    "search": "student",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://global-scholars.org.


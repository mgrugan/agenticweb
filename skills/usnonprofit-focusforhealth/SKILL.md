# Focus for Health

The official website of Focus for Health: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.focusforhealth.org
- **API:** https://www.focusforhealth.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Focus for Health

`social.usnonprofit_focusfor_news.search` · `GET /posts` · passed 3/3 live tests, ~883 ms

Latest news, announcements and notices published on the official website of Focus for Health, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_focusfor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Focus for Health

`social.usnonprofit_focusfor_pages.search` · `GET /pages` · passed 3/3 live tests, ~1413 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Focus for Health.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_focusfor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Focus for Health

`social.usnonprofit_focusfor_search.search` · `GET /search` · passed 3/3 live tests, ~2236 ms

Search all news and pages on the official website of Focus for Health and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"health"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_focusfor_search.search",
  "inputs": {
    "search": "health",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.focusforhealth.org.


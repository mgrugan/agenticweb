# Hartford Athletic

The official website of Hartford Athletic: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.hartfordathletic.com
- **API:** https://www.hartfordathletic.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Hartford Athletic

`social.usnonprofit_hartford_news.search` · `GET /posts` · passed 3/3 live tests, ~1104 ms

Latest news, announcements and notices published on the official website of Hartford Athletic, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_hartford_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Hartford Athletic

`social.usnonprofit_hartford_pages.search` · `GET /pages` · passed 3/3 live tests, ~1402 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Hartford Athletic.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_hartford_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Hartford Athletic

`social.usnonprofit_hartford_search.search` · `GET /search` · passed 3/3 live tests, ~1211 ms

Search all news and pages on the official website of Hartford Athletic and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"rescheduled"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_hartford_search.search",
  "inputs": {
    "search": "rescheduled",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.hartfordathletic.com.


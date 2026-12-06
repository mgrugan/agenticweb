# Long Island Rough Riders

The official website of Long Island Rough Riders: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.liroughriders.com
- **API:** https://www.liroughriders.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Long Island Rough Riders

`social.usnonprofit_liroughr_news.search` · `GET /posts` · passed 3/3 live tests, ~1546 ms

Latest news, announcements and notices published on the official website of Long Island Rough Riders, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_liroughr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Long Island Rough Riders

`social.usnonprofit_liroughr_pages.search` · `GET /pages` · passed 3/3 live tests, ~1317 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Long Island Rough Riders.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_liroughr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Long Island Rough Riders

`social.usnonprofit_liroughr_search.search` · `GET /search` · passed 3/3 live tests, ~2751 ms

Search all news and pages on the official website of Long Island Rough Riders and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"championship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_liroughr_search.search",
  "inputs": {
    "search": "championship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.liroughriders.com.


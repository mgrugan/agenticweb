# Ian's Friends Foundation

The official website of Ian's Friends Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://iansfriendsfoundation.com
- **API:** https://iansfriendsfoundation.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ian's Friends Foundation

`social.usnonprofit_iansfrie_news.search` · `GET /posts` · passed 3/3 live tests, ~2205 ms

Latest news, announcements and notices published on the official website of Ian's Friends Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iansfrie_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ian's Friends Foundation

`social.usnonprofit_iansfrie_pages.search` · `GET /pages` · passed 3/3 live tests, ~1469 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ian's Friends Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iansfrie_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ian's Friends Foundation

`social.usnonprofit_iansfrie_search.search` · `GET /search` · passed 3/3 live tests, ~2625 ms

Search all news and pages on the official website of Ian's Friends Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"symposium"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_iansfrie_search.search",
  "inputs": {
    "search": "symposium",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://iansfriendsfoundation.com.


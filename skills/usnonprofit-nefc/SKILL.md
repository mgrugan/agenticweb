# New England Futbol Club

The official website of New England Futbol Club: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://nefc.us
- **API:** https://nefc.us/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from New England Futbol Club

`social.usnonprofit_nefc_news.search` · `GET /posts` · passed 3/3 live tests, ~1915 ms

Latest news, announcements and notices published on the official website of New England Futbol Club, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nefc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of New England Futbol Club

`social.usnonprofit_nefc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1461 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of New England Futbol Club.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nefc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of New England Futbol Club

`social.usnonprofit_nefc_search.search` · `GET /search` · passed 3/3 live tests, ~1439 ms

Search all news and pages on the official website of New England Futbol Club and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"championship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nefc_search.search",
  "inputs": {
    "search": "championship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nefc.us.


# IBEW Local Union 212

The official website of IBEW Local Union 212: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://local212.com
- **API:** https://local212.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from IBEW Local Union 212

`social.usnonprofit_local212_news.search` · `GET /posts` · passed 3/3 live tests, ~2371 ms

Latest news, announcements and notices published on the official website of IBEW Local Union 212, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_local212_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of IBEW Local Union 212

`social.usnonprofit_local212_pages.search` · `GET /pages` · passed 3/3 live tests, ~1037 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of IBEW Local Union 212.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_local212_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of IBEW Local Union 212

`social.usnonprofit_local212_search.search` · `GET /search` · passed 3/3 live tests, ~2598 ms

Search all news and pages on the official website of IBEW Local Union 212 and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"greetings"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_local212_search.search",
  "inputs": {
    "search": "greetings",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://local212.com.


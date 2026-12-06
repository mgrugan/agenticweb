# National Mining Association

The official website of National Mining Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://nma.org
- **API:** https://nma.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Mining Association

`social.usnonprofit_nma_news.search` · `GET /posts` · passed 3/3 live tests, ~1064 ms

Latest news, announcements and notices published on the official website of National Mining Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nma_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Mining Association

`social.usnonprofit_nma_pages.search` · `GET /pages` · passed 3/3 live tests, ~1212 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Mining Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nma_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Mining Association

`social.usnonprofit_nma_search.search` · `GET /search` · passed 3/3 live tests, ~1025 ms

Search all news and pages on the official website of National Mining Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"statistical"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nma_search.search",
  "inputs": {
    "search": "statistical",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nma.org.


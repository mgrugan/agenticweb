# The PRASAD Project

The official website of The PRASAD Project: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://prasad.org
- **API:** https://prasad.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The PRASAD Project

`social.usnonprofit_prasad_news.search` · `GET /posts` · passed 3/3 live tests, ~2530 ms

Latest news, announcements and notices published on the official website of The PRASAD Project, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_prasad_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The PRASAD Project

`social.usnonprofit_prasad_pages.search` · `GET /pages` · passed 3/3 live tests, ~1728 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The PRASAD Project.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_prasad_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The PRASAD Project

`social.usnonprofit_prasad_search.search` · `GET /search` · passed 3/3 live tests, ~2099 ms

Search all news and pages on the official website of The PRASAD Project and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"appeal"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_prasad_search.search",
  "inputs": {
    "search": "appeal",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://prasad.org.


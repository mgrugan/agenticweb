# The Drake House

The official website of The Drake House: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://thedrakehouse.org
- **API:** https://thedrakehouse.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Drake House

`social.usnonprofit_thedrake_news.search` · `GET /posts` · passed 3/3 live tests, ~1039 ms

Latest news, announcements and notices published on the official website of The Drake House, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thedrake_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Drake House

`social.usnonprofit_thedrake_pages.search` · `GET /pages` · passed 3/3 live tests, ~1060 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Drake House.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thedrake_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Drake House

`social.usnonprofit_thedrake_search.search` · `GET /search` · passed 3/3 live tests, ~694 ms

Search all news and pages on the official website of The Drake House and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"homeless"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_thedrake_search.search",
  "inputs": {
    "search": "homeless",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://thedrakehouse.org.


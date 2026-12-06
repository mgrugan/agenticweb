# Wisconsin Entomological Society

The official website of Wisconsin Entomological Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.wisentsoc.org
- **API:** https://www.wisentsoc.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Wisconsin Entomological Society

`social.usnonprofit_wisentso_news.search` · `GET /posts` · passed 3/3 live tests, ~809 ms

Latest news, announcements and notices published on the official website of Wisconsin Entomological Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wisentso_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Wisconsin Entomological Society

`social.usnonprofit_wisentso_pages.search` · `GET /pages` · passed 3/3 live tests, ~1427 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Wisconsin Entomological Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wisentso_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Wisconsin Entomological Society

`social.usnonprofit_wisentso_search.search` · `GET /search` · passed 3/3 live tests, ~1075 ms

Search all news and pages on the official website of Wisconsin Entomological Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"meeting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_wisentso_search.search",
  "inputs": {
    "search": "meeting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.wisentsoc.org.


# Trout Unlimited

The official website of Trout Unlimited: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.tu.org
- **API:** https://www.tu.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Trout Unlimited

`social.usnonprofit_tu_news.search` · `GET /posts` · passed 3/3 live tests, ~1602 ms

Latest news, announcements and notices published on the official website of Trout Unlimited, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_tu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Trout Unlimited

`social.usnonprofit_tu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1460 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Trout Unlimited.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_tu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Trout Unlimited

`social.usnonprofit_tu_search.search` · `GET /search` · passed 3/3 live tests, ~1830 ms

Search all news and pages on the official website of Trout Unlimited and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"trout"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_tu_search.search",
  "inputs": {
    "search": "trout",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.tu.org.


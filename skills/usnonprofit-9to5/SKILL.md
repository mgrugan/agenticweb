# 9to5, National Association of Working Women

The official website of 9to5, National Association of Working Women: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.9to5.org
- **API:** https://www.9to5.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from 9to5, National Association of Working Women

`social.usnonprofit_9to5_news.search` · `GET /posts` · passed 3/3 live tests, ~1959 ms

Latest news, announcements and notices published on the official website of 9to5, National Association of Working Women, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_9to5_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of 9to5, National Association of Working W…

`social.usnonprofit_9to5_pages.search` · `GET /pages` · passed 3/3 live tests, ~1729 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of 9to5, National Association of Working Women.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_9to5_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of 9to5, National Association of Wo…

`social.usnonprofit_9to5_search.search` · `GET /search` · passed 3/3 live tests, ~1051 ms

Search all news and pages on the official website of 9to5, National Association of Working Women and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"november"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_9to5_search.search",
  "inputs": {
    "search": "november",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.9to5.org.


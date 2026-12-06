# YMCA of Central Massachusetts

The official website of YMCA of Central Massachusetts: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ymcaofcm.org
- **API:** https://www.ymcaofcm.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from YMCA of Central Massachusetts

`social.usnonprofit_ymcaofcm_news.search` · `GET /posts` · passed 3/3 live tests, ~2337 ms

Latest news, announcements and notices published on the official website of YMCA of Central Massachusetts, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ymcaofcm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of YMCA of Central Massachusetts

`social.usnonprofit_ymcaofcm_pages.search` · `GET /pages` · passed 3/3 live tests, ~2917 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of YMCA of Central Massachusetts.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ymcaofcm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of YMCA of Central Massachusetts

`social.usnonprofit_ymcaofcm_search.search` · `GET /search` · passed 3/3 live tests, ~2482 ms

Search all news and pages on the official website of YMCA of Central Massachusetts and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"tremendous"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ymcaofcm_search.search",
  "inputs": {
    "search": "tremendous",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ymcaofcm.org.


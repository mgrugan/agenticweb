# 100 Days in Appalachia

The official website of 100 Days in Appalachia: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.100daysinappalachia.com
- **API:** https://www.100daysinappalachia.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from 100 Days in Appalachia

`social.usnonprofit_100daysi_news.search` · `GET /posts` · passed 3/3 live tests, ~1223 ms

Latest news, announcements and notices published on the official website of 100 Days in Appalachia, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_100daysi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of 100 Days in Appalachia

`social.usnonprofit_100daysi_pages.search` · `GET /pages` · passed 3/3 live tests, ~1063 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of 100 Days in Appalachia.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_100daysi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of 100 Days in Appalachia

`social.usnonprofit_100daysi_search.search` · `GET /search` · passed 3/3 live tests, ~1053 ms

Search all news and pages on the official website of 100 Days in Appalachia and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"generation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_100daysi_search.search",
  "inputs": {
    "search": "generation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.100daysinappalachia.com.


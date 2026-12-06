# Farm-to-Consumer Legal Defense Fund

The official website of Farm-to-Consumer Legal Defense Fund: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.farmtoconsumer.org
- **API:** https://www.farmtoconsumer.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Farm-to-Consumer Legal Defense Fund

`social.usnonprofit_farmtoco_news.search` · `GET /posts` · passed 3/3 live tests, ~991 ms

Latest news, announcements and notices published on the official website of Farm-to-Consumer Legal Defense Fund, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_farmtoco_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Farm-to-Consumer Legal Defense Fund

`social.usnonprofit_farmtoco_pages.search` · `GET /pages` · passed 3/3 live tests, ~1398 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Farm-to-Consumer Legal Defense Fund.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_farmtoco_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Farm-to-Consumer Legal Defense Fund

`social.usnonprofit_farmtoco_search.search` · `GET /search` · passed 3/3 live tests, ~1422 ms

Search all news and pages on the official website of Farm-to-Consumer Legal Defense Fund and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"specialist"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_farmtoco_search.search",
  "inputs": {
    "search": "specialist",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.farmtoconsumer.org.


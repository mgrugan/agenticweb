# YMCA of San Diego County

The official website of YMCA of San Diego County: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ymcasd.org
- **API:** https://www.ymcasd.org/wp-json/wp/v2
- **robots.txt:** 16 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from YMCA of San Diego County

`social.usnonprofit_ymcasd_news.search` · `GET /posts` · passed 3/3 live tests, ~1868 ms

Latest news, announcements and notices published on the official website of YMCA of San Diego County, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ymcasd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of YMCA of San Diego County

`social.usnonprofit_ymcasd_pages.search` · `GET /pages` · passed 3/3 live tests, ~827 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of YMCA of San Diego County.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ymcasd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of YMCA of San Diego County

`social.usnonprofit_ymcasd_search.search` · `GET /search` · passed 3/3 live tests, ~1824 ms

Search all news and pages on the official website of YMCA of San Diego County and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"regulation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ymcasd_search.search",
  "inputs": {
    "search": "regulation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ymcasd.org.


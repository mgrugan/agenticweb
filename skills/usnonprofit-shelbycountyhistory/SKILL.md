# Shelby County Historical Society

The official website of Shelby County Historical Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.shelbycountyhistory.org
- **API:** https://www.shelbycountyhistory.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Shelby County Historical Society

`social.usnonprofit_shelbyco_news.search` · `GET /posts` · passed 3/3 live tests, ~2308 ms

Latest news, announcements and notices published on the official website of Shelby County Historical Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_shelbyco_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Shelby County Historical Society

`social.usnonprofit_shelbyco_pages.search` · `GET /pages` · passed 3/3 live tests, ~2566 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Shelby County Historical Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_shelbyco_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Shelby County Historical Society

`social.usnonprofit_shelbyco_search.search` · `GET /search` · passed 3/3 live tests, ~1242 ms

Search all news and pages on the official website of Shelby County Historical Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_shelbyco_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.shelbycountyhistory.org.


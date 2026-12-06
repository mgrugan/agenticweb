# Gretna Historical Society

The official website of Gretna Historical Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.gretnahistoricalsociety.org
- **API:** https://www.gretnahistoricalsociety.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Gretna Historical Society

`social.usnonprofit_gretnahi_news.search` · `GET /posts` · passed 3/3 live tests, ~1668 ms

Latest news, announcements and notices published on the official website of Gretna Historical Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gretnahi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Gretna Historical Society

`social.usnonprofit_gretnahi_pages.search` · `GET /pages` · passed 3/3 live tests, ~1056 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Gretna Historical Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gretnahi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Gretna Historical Society

`social.usnonprofit_gretnahi_search.search` · `GET /search` · passed 3/3 live tests, ~1180 ms

Search all news and pages on the official website of Gretna Historical Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"chronicles"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_gretnahi_search.search",
  "inputs": {
    "search": "chronicles",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.gretnahistoricalsociety.org.


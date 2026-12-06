# Community Foundation of North Central Washington

The official website of Community Foundation of North Central Washington: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cfncw.org
- **API:** https://cfncw.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Foundation of North Central Wash…

`social.usnonprofit_cfncw_news.search` · `GET /posts` · passed 3/3 live tests, ~720 ms

Latest news, announcements and notices published on the official website of Community Foundation of North Central Washington, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cfncw_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Foundation of North Central W…

`social.usnonprofit_cfncw_pages.search` · `GET /pages` · passed 3/3 live tests, ~690 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Foundation of North Central Washington.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cfncw_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community Foundation of North Ce…

`social.usnonprofit_cfncw_search.search` · `GET /search` · passed 3/3 live tests, ~1057 ms

Search all news and pages on the official website of Community Foundation of North Central Washington and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"december"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cfncw_search.search",
  "inputs": {
    "search": "december",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cfncw.org.


# Greater West Bloomfield Historical Society

The official website of Greater West Bloomfield Historical Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.gwbhs.org
- **API:** https://www.gwbhs.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Greater West Bloomfield Historical Society

`social.usnonprofit_gwbhs_news.search` · `GET /posts` · passed 3/3 live tests, ~1816 ms

Latest news, announcements and notices published on the official website of Greater West Bloomfield Historical Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gwbhs_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Greater West Bloomfield Historical Society

`social.usnonprofit_gwbhs_pages.search` · `GET /pages` · passed 3/3 live tests, ~1856 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Greater West Bloomfield Historical Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gwbhs_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Greater West Bloomfield Historic…

`social.usnonprofit_gwbhs_search.search` · `GET /search` · passed 3/3 live tests, ~2583 ms

Search all news and pages on the official website of Greater West Bloomfield Historical Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"archaeological"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_gwbhs_search.search",
  "inputs": {
    "search": "archaeological",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.gwbhs.org.


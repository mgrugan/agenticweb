# Indiana Black Expo, Inc.

The official website of Indiana Black Expo, Inc.: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.indianablackexpo.com
- **API:** https://www.indianablackexpo.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Indiana Black Expo, Inc

`social.usnonprofit_indianab_news.search` · `GET /posts` · passed 3/3 live tests, ~1513 ms

Latest news, announcements and notices published on the official website of Indiana Black Expo, Inc., newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_indianab_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Indiana Black Expo, Inc

`social.usnonprofit_indianab_pages.search` · `GET /pages` · passed 3/3 live tests, ~1419 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Indiana Black Expo, Inc..

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_indianab_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Indiana Black Expo, Inc

`social.usnonprofit_indianab_search.search` · `GET /search` · passed 3/3 live tests, ~1246 ms

Search all news and pages on the official website of Indiana Black Expo, Inc. and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"fireside"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_indianab_search.search",
  "inputs": {
    "search": "fireside",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.indianablackexpo.com.


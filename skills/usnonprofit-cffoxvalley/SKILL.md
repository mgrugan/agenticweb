# Community Foundation for the Fox Valley Region

The official website of Community Foundation for the Fox Valley Region: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cffoxvalley.org
- **API:** https://cffoxvalley.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Foundation for the Fox Valley Re…

`social.usnonprofit_cffoxval_news.search` · `GET /posts` · passed 3/3 live tests, ~1671 ms

Latest news, announcements and notices published on the official website of Community Foundation for the Fox Valley Region, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cffoxval_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Foundation for the Fox Valley…

`social.usnonprofit_cffoxval_pages.search` · `GET /pages` · passed 3/3 live tests, ~2496 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Foundation for the Fox Valley Region.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cffoxval_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community Foundation for the Fox…

`social.usnonprofit_cffoxval_search.search` · `GET /search` · passed 3/3 live tests, ~2446 ms

Search all news and pages on the official website of Community Foundation for the Fox Valley Region and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"giving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cffoxval_search.search",
  "inputs": {
    "search": "giving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cffoxvalley.org.


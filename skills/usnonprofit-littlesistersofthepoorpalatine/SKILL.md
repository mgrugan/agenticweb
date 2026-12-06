# Little Sisters of the Poor of Palatine - Saint Joseph's Home for the Elderly

The official website of Little Sisters of the Poor of Palatine - Saint Joseph's Home for the Elderly: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://littlesistersofthepoorpalatine.org
- **API:** https://littlesistersofthepoorpalatine.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Little Sisters of the Poor of Palatine - S…

`social.usnonprofit_littlesi_news.search` · `GET /posts` · passed 3/3 live tests, ~2430 ms

Latest news, announcements and notices published on the official website of Little Sisters of the Poor of Palatine - Saint Joseph's Home for the Elderly, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_littlesi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Little Sisters of the Poor of Palatine …

`social.usnonprofit_littlesi_pages.search` · `GET /pages` · passed 3/3 live tests, ~3648 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Little Sisters of the Poor of Palatine - Saint Joseph's Home for the Elderly.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_littlesi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Little Sisters of the Poor of Pa…

`social.usnonprofit_littlesi_search.search` · `GET /search` · passed 3/3 live tests, ~2172 ms

Search all news and pages on the official website of Little Sisters of the Poor of Palatine - Saint Joseph's Home for the Elderly and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"crafts"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_littlesi_search.search",
  "inputs": {
    "search": "crafts",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://littlesistersofthepoorpalatine.org.


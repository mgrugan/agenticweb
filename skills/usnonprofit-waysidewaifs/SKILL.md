# Wayside Waifs

The official website of Wayside Waifs: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://waysidewaifs.org
- **API:** https://waysidewaifs.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Wayside Waifs

`social.usnonprofit_waysidew_news.search` · `GET /posts` · passed 3/3 live tests, ~2200 ms

Latest news, announcements and notices published on the official website of Wayside Waifs, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_waysidew_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Wayside Waifs

`social.usnonprofit_waysidew_pages.search` · `GET /pages` · passed 3/3 live tests, ~1358 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Wayside Waifs.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_waysidew_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Wayside Waifs

`social.usnonprofit_waysidew_search.search` · `GET /search` · passed 3/3 live tests, ~1243 ms

Search all news and pages on the official website of Wayside Waifs and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"managing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_waysidew_search.search",
  "inputs": {
    "search": "managing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://waysidewaifs.org.


# Grand Rapids Ballet

The official website of Grand Rapids Ballet: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://grballet.com
- **API:** https://grballet.com/wp-json/wp/v2
- **robots.txt:** 10 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Grand Rapids Ballet

`social.usnonprofit_grballet_news.search` · `GET /posts` · passed 3/3 live tests, ~3398 ms

Latest news, announcements and notices published on the official website of Grand Rapids Ballet, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_grballet_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Grand Rapids Ballet

`social.usnonprofit_grballet_pages.search` · `GET /pages` · passed 3/3 live tests, ~2857 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Grand Rapids Ballet.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_grballet_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Grand Rapids Ballet

`social.usnonprofit_grballet_search.search` · `GET /search` · passed 3/3 live tests, ~3741 ms

Search all news and pages on the official website of Grand Rapids Ballet and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sofranko"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_grballet_search.search",
  "inputs": {
    "search": "sofranko",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://grballet.com.


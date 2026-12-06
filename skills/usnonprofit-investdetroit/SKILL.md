# Invest Detroit Foundation

The official website of Invest Detroit Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://investdetroit.com
- **API:** https://investdetroit.com/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Invest Detroit Foundation

`social.usnonprofit_investde_news.search` · `GET /posts` · passed 3/3 live tests, ~1217 ms

Latest news, announcements and notices published on the official website of Invest Detroit Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_investde_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Invest Detroit Foundation

`social.usnonprofit_investde_pages.search` · `GET /pages` · passed 3/3 live tests, ~2436 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Invest Detroit Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_investde_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Invest Detroit Foundation

`social.usnonprofit_investde_search.search` · `GET /search` · passed 3/3 live tests, ~1394 ms

Search all news and pages on the official website of Invest Detroit Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"eastern"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_investde_search.search",
  "inputs": {
    "search": "eastern",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://investdetroit.com.


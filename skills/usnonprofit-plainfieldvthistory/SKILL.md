# Plainfield Historical Society, Vermont

The official website of Plainfield Historical Society, Vermont: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.plainfieldvthistory.org
- **API:** https://www.plainfieldvthistory.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Plainfield Historical Society, Vermont

`social.usnonprofit_plainfie_news.search` · `GET /posts` · passed 3/3 live tests, ~2009 ms

Latest news, announcements and notices published on the official website of Plainfield Historical Society, Vermont, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_plainfie_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Plainfield Historical Society, Vermont

`social.usnonprofit_plainfie_pages.search` · `GET /pages` · passed 3/3 live tests, ~2527 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Plainfield Historical Society, Vermont.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_plainfie_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Plainfield Historical Society, V…

`social.usnonprofit_plainfie_search.search` · `GET /search` · passed 3/3 live tests, ~2268 ms

Search all news and pages on the official website of Plainfield Historical Society, Vermont and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"calendars"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_plainfie_search.search",
  "inputs": {
    "search": "calendars",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.plainfieldvthistory.org.


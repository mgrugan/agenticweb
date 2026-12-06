# Blue Water Baltimore

The official website of Blue Water Baltimore: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://bluewaterbaltimore.org
- **API:** https://bluewaterbaltimore.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Blue Water Baltimore

`social.usnonprofit_bluewate_news.search` · `GET /posts` · passed 3/3 live tests, ~523 ms

Latest news, announcements and notices published on the official website of Blue Water Baltimore, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bluewate_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Blue Water Baltimore

`social.usnonprofit_bluewate_pages.search` · `GET /pages` · passed 3/3 live tests, ~2683 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Blue Water Baltimore.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bluewate_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Blue Water Baltimore

`social.usnonprofit_bluewate_search.search` · `GET /search` · passed 3/3 live tests, ~1053 ms

Search all news and pages on the official website of Blue Water Baltimore and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"baltimore"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bluewate_search.search",
  "inputs": {
    "search": "baltimore",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bluewaterbaltimore.org.


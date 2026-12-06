# Dallas Symphony Orchestra

The official website of Dallas Symphony Orchestra: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.dallassymphony.org
- **API:** https://www.dallassymphony.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Dallas Symphony Orchestra

`social.usnonprofit_dallassy_news.search` · `GET /posts` · passed 3/3 live tests, ~1212 ms

Latest news, announcements and notices published on the official website of Dallas Symphony Orchestra, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_dallassy_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Dallas Symphony Orchestra

`social.usnonprofit_dallassy_pages.search` · `GET /pages` · passed 3/3 live tests, ~1508 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Dallas Symphony Orchestra.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_dallassy_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Dallas Symphony Orchestra

`social.usnonprofit_dallassy_search.search` · `GET /search` · passed 3/3 live tests, ~2305 ms

Search all news and pages on the official website of Dallas Symphony Orchestra and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"orchestra"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_dallassy_search.search",
  "inputs": {
    "search": "orchestra",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.dallassymphony.org.


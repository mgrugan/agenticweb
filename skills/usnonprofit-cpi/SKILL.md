# Conservative Partnership Institute

The official website of Conservative Partnership Institute: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cpi.org
- **API:** https://cpi.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Conservative Partnership Institute

`social.usnonprofit_cpi_news.search` · `GET /posts` · passed 3/3 live tests, ~1570 ms

Latest news, announcements and notices published on the official website of Conservative Partnership Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cpi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Conservative Partnership Institute

`social.usnonprofit_cpi_pages.search` · `GET /pages` · passed 3/3 live tests, ~440 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Conservative Partnership Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cpi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Conservative Partnership Institute

`social.usnonprofit_cpi_search.search` · `GET /search` · passed 3/3 live tests, ~769 ms

Search all news and pages on the official website of Conservative Partnership Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"scramble"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cpi_search.search",
  "inputs": {
    "search": "scramble",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cpi.org.


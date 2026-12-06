# Southern California Coastal Ocean Observing System

The official website of Southern California Coastal Ocean Observing System: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://sccoos.org
- **API:** https://sccoos.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Southern California Coastal Ocean Observin…

`social.usnonprofit_sccoos_news.search` · `GET /posts` · passed 3/3 live tests, ~2261 ms

Latest news, announcements and notices published on the official website of Southern California Coastal Ocean Observing System, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sccoos_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Southern California Coastal Ocean Obser…

`social.usnonprofit_sccoos_pages.search` · `GET /pages` · passed 3/3 live tests, ~3801 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Southern California Coastal Ocean Observing System.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sccoos_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Southern California Coastal Ocea…

`social.usnonprofit_sccoos_search.search` · `GET /search` · passed 3/3 live tests, ~2162 ms

Search all news and pages on the official website of Southern California Coastal Ocean Observing System and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"monitoring"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sccoos_search.search",
  "inputs": {
    "search": "monitoring",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://sccoos.org.


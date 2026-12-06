# Crowley's Ridge College

The official website of Crowley's Ridge College: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.crc.edu
- **API:** https://www.crc.edu/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 20s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Crowley's Ridge College

`social.usnonprofit_crc_news.search` · `GET /posts` · passed 3/3 live tests, ~1687 ms

Latest news, announcements and notices published on the official website of Crowley's Ridge College, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_crc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Crowley's Ridge College

`social.usnonprofit_crc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1483 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Crowley's Ridge College.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_crc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Crowley's Ridge College

`social.usnonprofit_crc_search.search` · `GET /search` · passed 3/3 live tests, ~2486 ms

Search all news and pages on the official website of Crowley's Ridge College and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"partners"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_crc_search.search",
  "inputs": {
    "search": "partners",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.crc.edu.


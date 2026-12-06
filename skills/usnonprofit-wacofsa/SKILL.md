# World Affairs Council of San Antonio

The official website of World Affairs Council of San Antonio: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://wacofsa.org
- **API:** https://wacofsa.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from World Affairs Council of San Antonio

`social.usnonprofit_wacofsa_news.search` · `GET /posts` · passed 3/3 live tests, ~2331 ms

Latest news, announcements and notices published on the official website of World Affairs Council of San Antonio, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wacofsa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of World Affairs Council of San Antonio

`social.usnonprofit_wacofsa_pages.search` · `GET /pages` · passed 3/3 live tests, ~2485 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of World Affairs Council of San Antonio.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wacofsa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of World Affairs Council of San Ant…

`social.usnonprofit_wacofsa_search.search` · `GET /search` · passed 3/3 live tests, ~1086 ms

Search all news and pages on the official website of World Affairs Council of San Antonio and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"gurupresario"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_wacofsa_search.search",
  "inputs": {
    "search": "gurupresario",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wacofsa.org.


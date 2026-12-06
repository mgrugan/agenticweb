# York County Libraries

The official website of York County Libraries: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.yorklibraries.org
- **API:** https://www.yorklibraries.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from York County Libraries

`social.usnonprofit_yorklibr_news.search` · `GET /posts` · passed 3/3 live tests, ~1814 ms

Latest news, announcements and notices published on the official website of York County Libraries, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_yorklibr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of York County Libraries

`social.usnonprofit_yorklibr_pages.search` · `GET /pages` · passed 3/3 live tests, ~3186 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of York County Libraries.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_yorklibr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of York County Libraries

`social.usnonprofit_yorklibr_search.search` · `GET /search` · passed 3/3 live tests, ~3909 ms

Search all news and pages on the official website of York County Libraries and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"announced"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_yorklibr_search.search",
  "inputs": {
    "search": "announced",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.yorklibraries.org.


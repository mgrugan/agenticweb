# The ALS Association Greater New York Chapter

The official website of The ALS Association Greater New York Chapter: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://als-ny.org
- **API:** https://als-ny.org/wp-json/wp/v2
- **robots.txt:** 19 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The ALS Association Greater New York Chapter

`social.usnonprofit_als_ny_news.search` · `GET /posts` · passed 3/3 live tests, ~1514 ms

Latest news, announcements and notices published on the official website of The ALS Association Greater New York Chapter, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_als_ny_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The ALS Association Greater New York Ch…

`social.usnonprofit_als_ny_pages.search` · `GET /pages` · passed 3/3 live tests, ~1276 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The ALS Association Greater New York Chapter.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_als_ny_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The ALS Association Greater New …

`social.usnonprofit_als_ny_search.search` · `GET /search` · passed 3/3 live tests, ~1486 ms

Search all news and pages on the official website of The ALS Association Greater New York Chapter and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"services"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_als_ny_search.search",
  "inputs": {
    "search": "services",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://als-ny.org.
Publishes llms.txt.


# River Rapids District Library

The official website of River Rapids District Library: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://riverrapidslibrary.org
- **API:** https://riverrapidslibrary.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from River Rapids District Library

`social.usnonprofit_riverrap_news.search` · `GET /posts` · passed 3/3 live tests, ~2260 ms

Latest news, announcements and notices published on the official website of River Rapids District Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_riverrap_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of River Rapids District Library

`social.usnonprofit_riverrap_pages.search` · `GET /pages` · passed 3/3 live tests, ~3596 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of River Rapids District Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_riverrap_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of River Rapids District Library

`social.usnonprofit_riverrap_search.search` · `GET /search` · passed 3/3 live tests, ~2958 ms

Search all news and pages on the official website of River Rapids District Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"address"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_riverrap_search.search",
  "inputs": {
    "search": "address",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://riverrapidslibrary.org.


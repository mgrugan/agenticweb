# Sister Carmen Community Center

The official website of Sister Carmen Community Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://sistercarmen.org
- **API:** https://sistercarmen.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sister Carmen Community Center

`social.usnonprofit_sisterca_news.search` · `GET /posts` · passed 3/3 live tests, ~1545 ms

Latest news, announcements and notices published on the official website of Sister Carmen Community Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sisterca_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sister Carmen Community Center

`social.usnonprofit_sisterca_pages.search` · `GET /pages` · passed 3/3 live tests, ~784 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sister Carmen Community Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sisterca_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sister Carmen Community Center

`social.usnonprofit_sisterca_search.search` · `GET /search` · passed 3/3 live tests, ~1155 ms

Search all news and pages on the official website of Sister Carmen Community Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"business"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sisterca_search.search",
  "inputs": {
    "search": "business",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://sistercarmen.org.


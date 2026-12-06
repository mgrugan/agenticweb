# Digital Promise

The official website of Digital Promise: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://digitalpromise.org
- **API:** https://digitalpromise.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Digital Promise

`social.usnonprofit_digitalp_news.search` · `GET /posts` · passed 3/3 live tests, ~940 ms

Latest news, announcements and notices published on the official website of Digital Promise, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_digitalp_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Digital Promise

`social.usnonprofit_digitalp_pages.search` · `GET /pages` · passed 3/3 live tests, ~1036 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Digital Promise.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_digitalp_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Digital Promise

`social.usnonprofit_digitalp_search.search` · `GET /search` · passed 3/3 live tests, ~1511 ms

Search all news and pages on the official website of Digital Promise and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_digitalp_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://digitalpromise.org.


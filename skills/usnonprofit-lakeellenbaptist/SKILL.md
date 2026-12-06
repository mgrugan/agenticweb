# Lake Ellen Baptist Church

The official website of Lake Ellen Baptist Church: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://lakeellenbaptist.org
- **API:** https://lakeellenbaptist.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lake Ellen Baptist Church

`social.usnonprofit_lakeelle_news.search` · `GET /posts` · passed 3/3 live tests, ~578 ms

Latest news, announcements and notices published on the official website of Lake Ellen Baptist Church, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lakeelle_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Lake Ellen Baptist Church

`social.usnonprofit_lakeelle_pages.search` · `GET /pages` · passed 3/3 live tests, ~1101 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Lake Ellen Baptist Church.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_lakeelle_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lake Ellen Baptist Church

`social.usnonprofit_lakeelle_search.search` · `GET /search` · passed 3/3 live tests, ~1162 ms

Search all news and pages on the official website of Lake Ellen Baptist Church and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_lakeelle_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://lakeellenbaptist.org.


# Marchex

The official website of Marchex: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.marchex.com
- **API:** https://www.marchex.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Marchex

`business.uscompany_marchex_news.search` · `GET /posts` · passed 3/3 live tests, ~2496 ms

Latest news, announcements and notices published on the official website of Marchex, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_marchex_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Marchex

`business.uscompany_marchex_pages.search` · `GET /pages` · passed 3/3 live tests, ~1322 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Marchex.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_marchex_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Marchex

`business.uscompany_marchex_search.search` · `GET /search` · passed 3/3 live tests, ~1353 ms

Search all news and pages on the official website of Marchex and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"services"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.uscompany_marchex_search.search",
  "inputs": {
    "search": "services",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.marchex.com.


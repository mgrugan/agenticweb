# Papal Foundation

The official website of Papal Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.thepapalfoundation.org
- **API:** https://www.thepapalfoundation.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Papal Foundation

`business.usorg_thepapalfounda_news.search` · `GET /posts` · passed 3/3 live tests, ~1677 ms

Latest news, announcements and notices published on the official website of Papal Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_thepapalfounda_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Papal Foundation

`business.usorg_thepapalfounda_pages.search` · `GET /pages` · passed 3/3 live tests, ~2270 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Papal Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_thepapalfounda_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Papal Foundation

`business.usorg_thepapalfounda_search.search` · `GET /search` · passed 3/3 live tests, ~1170 ms

Search all news and pages on the official website of Papal Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"families"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_thepapalfounda_search.search",
  "inputs": {
    "search": "families",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.thepapalfoundation.org.


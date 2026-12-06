# Girls Who Print

The official website of Girls Who Print: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://girlswhoprint.org
- **API:** https://girlswhoprint.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Girls Who Print

`business.usorg_girlswhoprint_news.search` · `GET /posts` · passed 3/3 live tests, ~3084 ms

Latest news, announcements and notices published on the official website of Girls Who Print, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_girlswhoprint_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Girls Who Print

`business.usorg_girlswhoprint_pages.search` · `GET /pages` · passed 3/3 live tests, ~559 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Girls Who Print.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_girlswhoprint_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Girls Who Print

`business.usorg_girlswhoprint_search.search` · `GET /search` · passed 3/3 live tests, ~864 ms

Search all news and pages on the official website of Girls Who Print and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"conference"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_girlswhoprint_search.search",
  "inputs": {
    "search": "conference",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://girlswhoprint.org.


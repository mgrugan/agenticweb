# MetroTex Association of REALTORS®

The official website of MetroTex Association of REALTORS®: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.mymetrotex.com
- **API:** https://www.mymetrotex.com/wp-json/wp/v2
- **robots.txt:** 15 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from MetroTex Association of REALTORS®

`business.usorg_mymetrotex_news.search` · `GET /posts` · passed 3/3 live tests, ~691 ms

Latest news, announcements and notices published on the official website of MetroTex Association of REALTORS®, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_mymetrotex_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of MetroTex Association of REALTORS®

`business.usorg_mymetrotex_pages.search` · `GET /pages` · passed 3/3 live tests, ~1583 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of MetroTex Association of REALTORS®.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_mymetrotex_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of MetroTex Association of REALTORS®

`business.usorg_mymetrotex_search.search` · `GET /search` · passed 3/3 live tests, ~3741 ms

Search all news and pages on the official website of MetroTex Association of REALTORS® and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"development"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_mymetrotex_search.search",
  "inputs": {
    "search": "development",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mymetrotex.com.


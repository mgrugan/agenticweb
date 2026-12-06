# Main Street Theater

The official website of Main Street Theater: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://mainstreettheater.com
- **API:** https://mainstreettheater.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Main Street Theater

`business.usorg_mainstreetthea_news.search` · `GET /posts` · passed 3/3 live tests, ~470 ms

Latest news, announcements and notices published on the official website of Main Street Theater, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_mainstreetthea_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Main Street Theater

`business.usorg_mainstreetthea_pages.search` · `GET /pages` · passed 3/3 live tests, ~762 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Main Street Theater.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_mainstreetthea_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Main Street Theater

`business.usorg_mainstreetthea_search.search` · `GET /search` · passed 3/3 live tests, ~1771 ms

Search all news and pages on the official website of Main Street Theater and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"requirements"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_mainstreetthea_search.search",
  "inputs": {
    "search": "requirements",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mainstreettheater.com.


# Irving S. Gilmore Foundation

The official website of Irving S. Gilmore Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.isgilmore.org
- **API:** https://www.isgilmore.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Irving S. Gilmore Foundation

`business.usorg_isgilmore_news.search` · `GET /posts` · passed 3/3 live tests, ~137 ms

Latest news, announcements and notices published on the official website of Irving S. Gilmore Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_isgilmore_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Irving S. Gilmore Foundation

`business.usorg_isgilmore_pages.search` · `GET /pages` · passed 3/3 live tests, ~703 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Irving S. Gilmore Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_isgilmore_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Irving S. Gilmore Foundation

`business.usorg_isgilmore_search.search` · `GET /search` · passed 3/3 live tests, ~368 ms

Search all news and pages on the official website of Irving S. Gilmore Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"kindleberger"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_isgilmore_search.search",
  "inputs": {
    "search": "kindleberger",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.isgilmore.org.


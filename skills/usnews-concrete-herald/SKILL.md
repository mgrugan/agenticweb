# The Concrete Herald

The official website of The Concrete Herald: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.concrete-herald.com
- **API:** https://www.concrete-herald.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Concrete Herald

`media.usnews_concrete_hera_news.search` · `GET /posts` · passed 3/3 live tests, ~1091 ms

Latest news, announcements and notices published on the official website of The Concrete Herald, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_concrete_hera_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Concrete Herald

`media.usnews_concrete_hera_pages.search` · `GET /pages` · passed 3/3 live tests, ~118 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Concrete Herald.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_concrete_hera_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Concrete Herald

`media.usnews_concrete_hera_search.search` · `GET /search` · passed 3/3 live tests, ~208 ms

Search all news and pages on the official website of The Concrete Herald and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"introduction"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_concrete_hera_search.search",
  "inputs": {
    "search": "introduction",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.concrete-herald.com.


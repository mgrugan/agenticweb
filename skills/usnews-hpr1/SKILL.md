# High Plains Reader

The official website of High Plains Reader: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://hpr1.com
- **API:** https://hpr1.com/wp-json/wp/v2
- **robots.txt:** 55 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from High Plains Reader

`media.usnews_hpr1_news.search` · `GET /posts` · passed 3/3 live tests, ~1095 ms

Latest news, announcements and notices published on the official website of High Plains Reader, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_hpr1_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of High Plains Reader

`media.usnews_hpr1_pages.search` · `GET /pages` · passed 3/3 live tests, ~1357 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of High Plains Reader.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_hpr1_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of High Plains Reader

`media.usnews_hpr1_search.search` · `GET /search` · passed 3/3 live tests, ~731 ms

Search all news and pages on the official website of High Plains Reader and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"department"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_hpr1_search.search",
  "inputs": {
    "search": "department",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://hpr1.com.
Publishes llms.txt.


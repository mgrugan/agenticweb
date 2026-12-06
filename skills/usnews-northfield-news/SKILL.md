# Northfield News

The official website of Northfield News: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://northfield-news.com
- **API:** https://northfield-news.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Northfield News

`media.usnews_northfield_ne_news.search` · `GET /posts` · passed 3/3 live tests, ~2022 ms

Latest news, announcements and notices published on the official website of Northfield News, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_northfield_ne_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Northfield News

`media.usnews_northfield_ne_pages.search` · `GET /pages` · passed 3/3 live tests, ~1699 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Northfield News.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_northfield_ne_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Northfield News

`media.usnews_northfield_ne_search.search` · `GET /search` · passed 3/3 live tests, ~1756 ms

Search all news and pages on the official website of Northfield News and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"building"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_northfield_ne_search.search",
  "inputs": {
    "search": "building",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://northfield-news.com.


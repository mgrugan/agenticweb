# The Student Life

The official website of The Student Life: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://tsl.news
- **API:** https://tsl.news/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Student Life

`media.usnews_tsl_news_news.search` · `GET /posts` · passed 3/3 live tests, ~1183 ms

Latest news, announcements and notices published on the official website of The Student Life, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_tsl_news_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Student Life

`media.usnews_tsl_news_pages.search` · `GET /pages` · passed 3/3 live tests, ~655 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Student Life.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_tsl_news_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Student Life

`media.usnews_tsl_news_search.search` · `GET /search` · passed 3/3 live tests, ~1571 ms

Search all news and pages on the official website of The Student Life and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"administrative"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_tsl_news_search.search",
  "inputs": {
    "search": "administrative",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://tsl.news.


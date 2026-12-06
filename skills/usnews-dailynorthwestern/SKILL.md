# The Daily Northwestern

The official website of The Daily Northwestern: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.dailynorthwestern.com
- **API:** https://www.dailynorthwestern.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Daily Northwestern

`media.usnews_dailynorthwes_news.search` · `GET /posts` · passed 3/3 live tests, ~352 ms

Latest news, announcements and notices published on the official website of The Daily Northwestern, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_dailynorthwes_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Daily Northwestern

`media.usnews_dailynorthwes_pages.search` · `GET /pages` · passed 3/3 live tests, ~486 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Daily Northwestern.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_dailynorthwes_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Daily Northwestern

`media.usnews_dailynorthwes_search.search` · `GET /search` · passed 3/3 live tests, ~8898 ms

Search all news and pages on the official website of The Daily Northwestern and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"longest"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_dailynorthwes_search.search",
  "inputs": {
    "search": "longest",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.dailynorthwestern.com.


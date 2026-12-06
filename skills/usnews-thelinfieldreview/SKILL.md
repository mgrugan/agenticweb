# The Linfield Review

The official website of The Linfield Review: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.thelinfieldreview.com
- **API:** https://www.thelinfieldreview.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Linfield Review

`media.usnews_thelinfieldre_news.search` · `GET /posts` · passed 3/3 live tests, ~612 ms

Latest news, announcements and notices published on the official website of The Linfield Review, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thelinfieldre_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Linfield Review

`media.usnews_thelinfieldre_pages.search` · `GET /pages` · passed 3/3 live tests, ~939 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Linfield Review.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thelinfieldre_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Linfield Review

`media.usnews_thelinfieldre_search.search` · `GET /search` · passed 3/3 live tests, ~1382 ms

Search all news and pages on the official website of The Linfield Review and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"linfield"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_thelinfieldre_search.search",
  "inputs": {
    "search": "linfield",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.thelinfieldreview.com.


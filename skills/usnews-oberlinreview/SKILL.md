# The Oberlin Review

The official website of The Oberlin Review: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.oberlinreview.org
- **API:** https://www.oberlinreview.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Oberlin Review

`media.usnews_oberlinreview_news.search` · `GET /posts` · passed 3/3 live tests, ~908 ms

Latest news, announcements and notices published on the official website of The Oberlin Review, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_oberlinreview_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Oberlin Review

`media.usnews_oberlinreview_pages.search` · `GET /pages` · passed 3/3 live tests, ~1176 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Oberlin Review.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_oberlinreview_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Oberlin Review

`media.usnews_oberlinreview_search.search` · `GET /search` · passed 3/3 live tests, ~2809 ms

Search all news and pages on the official website of The Oberlin Review and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"relocation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_oberlinreview_search.search",
  "inputs": {
    "search": "relocation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.oberlinreview.org.


# The Tiger

The official website of The Tiger: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.thetigernews.com
- **API:** https://www.thetigernews.com/wp-json/wp/v2
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Tiger

`media.usnews_thetigernews_news.search` · `GET /posts` · passed 3/3 live tests, ~812 ms

Latest news, announcements and notices published on the official website of The Tiger, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thetigernews_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Tiger

`media.usnews_thetigernews_pages.search` · `GET /pages` · passed 3/3 live tests, ~1033 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Tiger.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thetigernews_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Tiger

`media.usnews_thetigernews_search.search` · `GET /search` · passed 3/3 live tests, ~971 ms

Search all news and pages on the official website of The Tiger and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"suffering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_thetigernews_search.search",
  "inputs": {
    "search": "suffering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.thetigernews.com.
Publishes llms.txt.


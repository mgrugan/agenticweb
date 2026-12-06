# The New Era

The official website of The New Era: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.sweethomenews.com
- **API:** https://www.sweethomenews.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The New Era

`media.usnews_sweethomenews_news.search` · `GET /posts` · passed 3/3 live tests, ~547 ms

Latest news, announcements and notices published on the official website of The New Era, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_sweethomenews_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The New Era

`media.usnews_sweethomenews_pages.search` · `GET /pages` · passed 3/3 live tests, ~188 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The New Era.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_sweethomenews_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The New Era

`media.usnews_sweethomenews_search.search` · `GET /search` · passed 3/3 live tests, ~506 ms

Search all news and pages on the official website of The New Era and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"straight"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_sweethomenews_search.search",
  "inputs": {
    "search": "straight",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sweethomenews.com.


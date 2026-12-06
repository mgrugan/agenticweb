# The Carroll News

The official website of The Carroll News: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.carrollnews.org
- **API:** https://www.carrollnews.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Carroll News

`media.usnews_carrollnews_news.search` · `GET /posts` · passed 3/3 live tests, ~635 ms

Latest news, announcements and notices published on the official website of The Carroll News, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_carrollnews_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Carroll News

`media.usnews_carrollnews_pages.search` · `GET /pages` · passed 3/3 live tests, ~269 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Carroll News.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_carrollnews_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Carroll News

`media.usnews_carrollnews_search.search` · `GET /search` · passed 3/3 live tests, ~364 ms

Search all news and pages on the official website of The Carroll News and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"priorities"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_carrollnews_search.search",
  "inputs": {
    "search": "priorities",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.carrollnews.org.


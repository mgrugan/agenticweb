# Yellow Springs News

The official website of Yellow Springs News: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.ysnews.com
- **API:** https://www.ysnews.com/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Yellow Springs News

`media.usnews_ysnews_news.search` · `GET /posts` · passed 3/3 live tests, ~5212 ms

Latest news, announcements and notices published on the official website of Yellow Springs News, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_ysnews_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Yellow Springs News

`media.usnews_ysnews_pages.search` · `GET /pages` · passed 3/3 live tests, ~4089 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Yellow Springs News.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_ysnews_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Yellow Springs News

`media.usnews_ysnews_search.search` · `GET /search` · passed 3/3 live tests, ~3943 ms

Search all news and pages on the official website of Yellow Springs News and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"engine"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_ysnews_search.search",
  "inputs": {
    "search": "engine",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ysnews.com.


# UWM Post

The official website of UWM Post: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://uwmpost.com
- **API:** https://uwmpost.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from UWM Post

`media.usnews_uwmpost_news.search` · `GET /posts` · passed 3/3 live tests, ~209 ms

Latest news, announcements and notices published on the official website of UWM Post, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_uwmpost_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of UWM Post

`media.usnews_uwmpost_pages.search` · `GET /pages` · passed 3/3 live tests, ~194 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of UWM Post.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_uwmpost_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of UWM Post

`media.usnews_uwmpost_search.search` · `GET /search` · passed 3/3 live tests, ~256 ms

Search all news and pages on the official website of UWM Post and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"december"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_uwmpost_search.search",
  "inputs": {
    "search": "december",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://uwmpost.com.


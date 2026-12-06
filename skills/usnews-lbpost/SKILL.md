# Long Beach Post

The official website of Long Beach Post: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.lbpost.com
- **API:** https://www.lbpost.com/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Long Beach Post

`media.usnews_lbpost_news.search` · `GET /posts` · passed 3/3 live tests, ~540 ms

Latest news, announcements and notices published on the official website of Long Beach Post, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_lbpost_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Long Beach Post

`media.usnews_lbpost_pages.search` · `GET /pages` · passed 3/3 live tests, ~601 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Long Beach Post.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_lbpost_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Long Beach Post

`media.usnews_lbpost_search.search` · `GET /search` · passed 3/3 live tests, ~927 ms

Search all news and pages on the official website of Long Beach Post and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"nationally"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_lbpost_search.search",
  "inputs": {
    "search": "nationally",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lbpost.com.


# NYC Daily Post

The official website of NYC Daily Post: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://nycdailypost.com
- **API:** https://nycdailypost.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from NYC Daily Post

`media.usnews_nycdailypost_news.search` · `GET /posts` · passed 3/3 live tests, ~1057 ms

Latest news, announcements and notices published on the official website of NYC Daily Post, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_nycdailypost_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of NYC Daily Post

`media.usnews_nycdailypost_pages.search` · `GET /pages` · passed 3/3 live tests, ~704 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of NYC Daily Post.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_nycdailypost_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of NYC Daily Post

`media.usnews_nycdailypost_search.search` · `GET /search` · passed 3/3 live tests, ~475 ms

Search all news and pages on the official website of NYC Daily Post and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"rebranding"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_nycdailypost_search.search",
  "inputs": {
    "search": "rebranding",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nycdailypost.com.


# Santa Monica Mirror

The official website of Santa Monica Mirror: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.smmirror.com
- **API:** https://www.smmirror.com/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Santa Monica Mirror

`media.usnews_smmirror_news.search` · `GET /posts` · passed 3/3 live tests, ~235 ms

Latest news, announcements and notices published on the official website of Santa Monica Mirror, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_smmirror_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Santa Monica Mirror

`media.usnews_smmirror_pages.search` · `GET /pages` · passed 3/3 live tests, ~674 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Santa Monica Mirror.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_smmirror_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Santa Monica Mirror

`media.usnews_smmirror_search.search` · `GET /search` · passed 3/3 live tests, ~504 ms

Search all news and pages on the official website of Santa Monica Mirror and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"rebuilding"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_smmirror_search.search",
  "inputs": {
    "search": "rebuilding",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.smmirror.com.


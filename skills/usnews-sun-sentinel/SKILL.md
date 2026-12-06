# South Florida Sun Sentinel

The official website of South Florida Sun Sentinel: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.sun-sentinel.com
- **API:** https://www.sun-sentinel.com/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from South Florida Sun Sentinel

`media.usnews_sun_sentinel_news.search` · `GET /posts` · passed 3/3 live tests, ~791 ms

Latest news, announcements and notices published on the official website of South Florida Sun Sentinel, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_sun_sentinel_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of South Florida Sun Sentinel

`media.usnews_sun_sentinel_pages.search` · `GET /pages` · passed 3/3 live tests, ~934 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of South Florida Sun Sentinel.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_sun_sentinel_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of South Florida Sun Sentinel

`media.usnews_sun_sentinel_search.search` · `GET /search` · passed 3/3 live tests, ~453 ms

Search all news and pages on the official website of South Florida Sun Sentinel and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hurricanes"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_sun_sentinel_search.search",
  "inputs": {
    "search": "hurricanes",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sun-sentinel.com.


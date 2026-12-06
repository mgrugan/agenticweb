# Baltimore Beat

The official website of Baltimore Beat: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://baltimorebeat.com
- **API:** https://baltimorebeat.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Baltimore Beat

`media.usnews_baltimorebeat_news.search` · `GET /posts` · passed 3/3 live tests, ~901 ms

Latest news, announcements and notices published on the official website of Baltimore Beat, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_baltimorebeat_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Baltimore Beat

`media.usnews_baltimorebeat_pages.search` · `GET /pages` · passed 3/3 live tests, ~232 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Baltimore Beat.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_baltimorebeat_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Baltimore Beat

`media.usnews_baltimorebeat_search.search` · `GET /search` · passed 3/3 live tests, ~1553 ms

Search all news and pages on the official website of Baltimore Beat and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"businesses"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_baltimorebeat_search.search",
  "inputs": {
    "search": "businesses",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://baltimorebeat.com.
Publishes llms.txt.


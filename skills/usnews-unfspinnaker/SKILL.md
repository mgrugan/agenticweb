# The Spinnaker

The official website of The Spinnaker: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.unfspinnaker.com
- **API:** https://www.unfspinnaker.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 6s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Spinnaker

`media.usnews_unfspinnaker_news.search` · `GET /posts` · passed 3/3 live tests, ~673 ms

Latest news, announcements and notices published on the official website of The Spinnaker, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_unfspinnaker_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Spinnaker

`media.usnews_unfspinnaker_pages.search` · `GET /pages` · passed 3/3 live tests, ~428 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Spinnaker.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_unfspinnaker_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Spinnaker

`media.usnews_unfspinnaker_search.search` · `GET /search` · passed 3/3 live tests, ~3905 ms

Search all news and pages on the official website of The Spinnaker and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"outscored"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_unfspinnaker_search.search",
  "inputs": {
    "search": "outscored",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.unfspinnaker.com.
Publishes llms.txt.


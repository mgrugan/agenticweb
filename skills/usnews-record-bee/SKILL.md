# Lake County Record-Bee

The official website of Lake County Record-Bee: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.record-bee.com
- **API:** https://www.record-bee.com/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lake County Record-Bee

`media.usnews_record_bee_news.search` · `GET /posts` · passed 3/3 live tests, ~933 ms

Latest news, announcements and notices published on the official website of Lake County Record-Bee, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_record_bee_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Lake County Record-Bee

`media.usnews_record_bee_pages.search` · `GET /pages` · passed 3/3 live tests, ~489 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Lake County Record-Bee.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_record_bee_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lake County Record-Bee

`media.usnews_record_bee_search.search` · `GET /search` · passed 3/3 live tests, ~444 ms

Search all news and pages on the official website of Lake County Record-Bee and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"surprising"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_record_bee_search.search",
  "inputs": {
    "search": "surprising",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.record-bee.com.


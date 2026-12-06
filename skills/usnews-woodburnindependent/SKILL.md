# Woodburn Independent

The official website of Woodburn Independent: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://woodburnindependent.com
- **API:** https://woodburnindependent.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Woodburn Independent

`media.usnews_woodburnindep_news.search` · `GET /posts` · passed 3/3 live tests, ~1115 ms

Latest news, announcements and notices published on the official website of Woodburn Independent, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_woodburnindep_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Woodburn Independent

`media.usnews_woodburnindep_pages.search` · `GET /pages` · passed 3/3 live tests, ~1450 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Woodburn Independent.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_woodburnindep_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Woodburn Independent

`media.usnews_woodburnindep_search.search` · `GET /search` · passed 3/3 live tests, ~667 ms

Search all news and pages on the official website of Woodburn Independent and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"turning"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_woodburnindep_search.search",
  "inputs": {
    "search": "turning",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://woodburnindependent.com.


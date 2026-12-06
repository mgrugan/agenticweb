# The Hilltop

The official website of The Hilltop: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://thehilltoponline.com
- **API:** https://thehilltoponline.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Hilltop

`media.usnews_thehilltoponl_news.search` · `GET /posts` · passed 3/3 live tests, ~1394 ms

Latest news, announcements and notices published on the official website of The Hilltop, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thehilltoponl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Hilltop

`media.usnews_thehilltoponl_pages.search` · `GET /pages` · passed 3/3 live tests, ~787 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Hilltop.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_thehilltoponl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Hilltop

`media.usnews_thehilltoponl_search.search` · `GET /search` · passed 3/3 live tests, ~1046 ms

Search all news and pages on the official website of The Hilltop and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"message"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_thehilltoponl_search.search",
  "inputs": {
    "search": "message",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://thehilltoponline.com.


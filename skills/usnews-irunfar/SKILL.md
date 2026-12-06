# iRunFar

The official website of iRunFar: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.irunfar.com
- **API:** https://www.irunfar.com/wp-json/wp/v2
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from iRunFar

`media.usnews_irunfar_news.search` · `GET /posts` · passed 3/3 live tests, ~581 ms

Latest news, announcements and notices published on the official website of iRunFar, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_irunfar_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of iRunFar

`media.usnews_irunfar_pages.search` · `GET /pages` · passed 3/3 live tests, ~855 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of iRunFar.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_irunfar_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of iRunFar

`media.usnews_irunfar_search.search` · `GET /search` · passed 3/3 live tests, ~719 ms

Search all news and pages on the official website of iRunFar and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"selections"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_irunfar_search.search",
  "inputs": {
    "search": "selections",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.irunfar.com.
Publishes llms.txt.


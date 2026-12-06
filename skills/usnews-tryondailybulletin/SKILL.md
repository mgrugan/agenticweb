# Tryon Daily Bulletin

The official website of Tryon Daily Bulletin: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://tryondailybulletin.com
- **API:** https://tryondailybulletin.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Tryon Daily Bulletin

`media.usnews_tryondailybul_news.search` · `GET /posts` · passed 3/3 live tests, ~151 ms

Latest news, announcements and notices published on the official website of Tryon Daily Bulletin, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_tryondailybul_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Tryon Daily Bulletin

`media.usnews_tryondailybul_pages.search` · `GET /pages` · passed 3/3 live tests, ~152 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Tryon Daily Bulletin.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_tryondailybul_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Tryon Daily Bulletin

`media.usnews_tryondailybul_search.search` · `GET /search` · passed 3/3 live tests, ~281 ms

Search all news and pages on the official website of Tryon Daily Bulletin and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"christmas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_tryondailybul_search.search",
  "inputs": {
    "search": "christmas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://tryondailybulletin.com.


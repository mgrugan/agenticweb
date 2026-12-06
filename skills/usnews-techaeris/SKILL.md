# Techaeris

The official website of Techaeris: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://techaeris.com
- **API:** https://techaeris.com/wp-json/wp/v2
- **robots.txt:** 10 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Techaeris

`media.usnews_techaeris_news.search` · `GET /posts` · passed 3/3 live tests, ~1335 ms

Latest news, announcements and notices published on the official website of Techaeris, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_techaeris_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Techaeris

`media.usnews_techaeris_pages.search` · `GET /pages` · passed 3/3 live tests, ~575 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Techaeris.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_techaeris_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Techaeris

`media.usnews_techaeris_search.search` · `GET /search` · passed 3/3 live tests, ~1111 ms

Search all news and pages on the official website of Techaeris and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"creators"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_techaeris_search.search",
  "inputs": {
    "search": "creators",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://techaeris.com.


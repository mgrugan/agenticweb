# La Voz

The official website of La Voz: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://lavozcolorado.com
- **API:** https://lavozcolorado.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from La Voz

`media.usnews_lavozcolorado_news.search` · `GET /posts` · passed 3/3 live tests, ~225 ms

Latest news, announcements and notices published on the official website of La Voz, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_lavozcolorado_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of La Voz

`media.usnews_lavozcolorado_pages.search` · `GET /pages` · passed 3/3 live tests, ~205 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of La Voz.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_lavozcolorado_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of La Voz

`media.usnews_lavozcolorado_search.search` · `GET /search` · passed 3/3 live tests, ~295 ms

Search all news and pages on the official website of La Voz and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mantienen"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_lavozcolorado_search.search",
  "inputs": {
    "search": "mantienen",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://lavozcolorado.com.


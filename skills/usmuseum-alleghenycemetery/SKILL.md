# Allegheny Cemetery Historical Association

The official website of Allegheny Cemetery Historical Association: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://alleghenycemetery.com
- **API:** https://alleghenycemetery.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Allegheny Cemetery Historical Association

`places.usmuseum_alleghenyce_news.search` · `GET /posts` · passed 3/3 live tests, ~2561 ms

Latest news, announcements and notices published on the official website of Allegheny Cemetery Historical Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_alleghenyce_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Allegheny Cemetery Historical Association

`places.usmuseum_alleghenyce_pages.search` · `GET /pages` · passed 3/3 live tests, ~1863 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Allegheny Cemetery Historical Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_alleghenyce_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Allegheny Cemetery Historical As…

`places.usmuseum_alleghenyce_search.search` · `GET /search` · passed 3/3 live tests, ~2190 ms

Search all news and pages on the official website of Allegheny Cemetery Historical Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"revolutionary"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_alleghenyce_search.search",
  "inputs": {
    "search": "revolutionary",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://alleghenycemetery.com.


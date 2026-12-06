# Ewing Gallery Of Art & Architecture

The official website of Ewing Gallery Of Art & Architecture: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://ewing-gallery.utk.edu
- **API:** https://ewing-gallery.utk.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ewing Gallery Of Art & Architecture

`places.usmuseum_ewing_galle_news.search` · `GET /posts` · passed 3/3 live tests, ~2284 ms

Latest news, announcements and notices published on the official website of Ewing Gallery Of Art & Architecture, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_ewing_galle_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ewing Gallery Of Art & Architecture

`places.usmuseum_ewing_galle_pages.search` · `GET /pages` · passed 3/3 live tests, ~2754 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ewing Gallery Of Art & Architecture.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_ewing_galle_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ewing Gallery Of Art & Architecture

`places.usmuseum_ewing_galle_search.search` · `GET /search` · passed 3/3 live tests, ~587 ms

Search all news and pages on the official website of Ewing Gallery Of Art & Architecture and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"students"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_ewing_galle_search.search",
  "inputs": {
    "search": "students",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ewing-gallery.utk.edu.


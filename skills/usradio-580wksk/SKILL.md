# WKSK

The official website of WKSK: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://580wksk.com
- **API:** https://580wksk.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WKSK

`media.usradio_580wksk_news.search` · `GET /posts` · passed 3/3 live tests, ~728 ms

Latest news, announcements and notices published on the official website of WKSK, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_580wksk_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WKSK

`media.usradio_580wksk_pages.search` · `GET /pages` · passed 3/3 live tests, ~1149 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WKSK.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_580wksk_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WKSK

`media.usradio_580wksk_search.search` · `GET /search` · passed 3/3 live tests, ~1047 ms

Search all news and pages on the official website of WKSK and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sports"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_580wksk_search.search",
  "inputs": {
    "search": "sports",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://580wksk.com.


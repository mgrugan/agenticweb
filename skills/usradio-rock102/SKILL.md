# WAQY

The official website of WAQY: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://rock102.com
- **API:** https://rock102.com/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WAQY

`media.usradio_rock102_news.search` · `GET /posts` · passed 3/3 live tests, ~1049 ms

Latest news, announcements and notices published on the official website of WAQY, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_rock102_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WAQY

`media.usradio_rock102_pages.search` · `GET /pages` · passed 3/3 live tests, ~1072 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WAQY.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_rock102_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WAQY

`media.usradio_rock102_search.search` · `GET /search` · passed 3/3 live tests, ~1142 ms

Search all news and pages on the official website of WAQY and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"restaurant"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_rock102_search.search",
  "inputs": {
    "search": "restaurant",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://rock102.com.


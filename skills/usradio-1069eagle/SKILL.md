# KEGK

The official website of KEGK: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://1069eagle.com
- **API:** https://1069eagle.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KEGK

`media.usradio_1069eagle_news.search` · `GET /posts` · passed 3/3 live tests, ~802 ms

Latest news, announcements and notices published on the official website of KEGK, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_1069eagle_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KEGK

`media.usradio_1069eagle_pages.search` · `GET /pages` · passed 3/3 live tests, ~1135 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KEGK.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_1069eagle_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KEGK

`media.usradio_1069eagle_search.search` · `GET /search` · passed 3/3 live tests, ~1062 ms

Search all news and pages on the official website of KEGK and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"weekend"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_1069eagle_search.search",
  "inputs": {
    "search": "weekend",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://1069eagle.com.


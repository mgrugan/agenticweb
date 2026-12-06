# KMRZ-FM

The official website of KMRZ-FM: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://106kmrz.com
- **API:** https://106kmrz.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KMRZ-FM

`media.usradio_106kmrz_news.search` · `GET /posts` · passed 3/3 live tests, ~2279 ms

Latest news, announcements and notices published on the official website of KMRZ-FM, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_106kmrz_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KMRZ-FM

`media.usradio_106kmrz_pages.search` · `GET /pages` · passed 3/3 live tests, ~3620 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KMRZ-FM.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_106kmrz_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KMRZ-FM

`media.usradio_106kmrz_search.search` · `GET /search` · passed 3/3 live tests, ~1263 ms

Search all news and pages on the official website of KMRZ-FM and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"wyoradio"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_106kmrz_search.search",
  "inputs": {
    "search": "wyoradio",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://106kmrz.com.


# KCCR-FM

The official website of KCCR-FM: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.capitalcityrock.com
- **API:** https://www.capitalcityrock.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KCCR-FM

`media.usradio_capitalcityr_news.search` · `GET /posts` · passed 3/3 live tests, ~1088 ms

Latest news, announcements and notices published on the official website of KCCR-FM, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_capitalcityr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KCCR-FM

`media.usradio_capitalcityr_pages.search` · `GET /pages` · passed 3/3 live tests, ~1205 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KCCR-FM.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_capitalcityr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KCCR-FM

`media.usradio_capitalcityr_search.search` · `GET /search` · passed 3/3 live tests, ~1062 ms

Search all news and pages on the official website of KCCR-FM and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"emotional"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_capitalcityr_search.search",
  "inputs": {
    "search": "emotional",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.capitalcityrock.com.


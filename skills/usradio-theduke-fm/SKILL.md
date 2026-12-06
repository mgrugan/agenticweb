# WDKW

The official website of WDKW: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://theduke.fm
- **API:** https://theduke.fm/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WDKW

`media.usradio_theduke_fm_news.search` · `GET /posts` · passed 3/3 live tests, ~1966 ms

Latest news, announcements and notices published on the official website of WDKW, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_theduke_fm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WDKW

`media.usradio_theduke_fm_pages.search` · `GET /pages` · passed 3/3 live tests, ~1022 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WDKW.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_theduke_fm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WDKW

`media.usradio_theduke_fm_search.search` · `GET /search` · passed 3/3 live tests, ~6706 ms

Search all news and pages on the official website of WDKW and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"zelenskiy"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_theduke_fm_search.search",
  "inputs": {
    "search": "zelenskiy",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://theduke.fm.


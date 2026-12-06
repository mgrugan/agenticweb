# WKXB

The official website of WKXB: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.jammin999fm.com
- **API:** https://www.jammin999fm.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WKXB

`media.usradio_jammin999fm_news.search` · `GET /posts` · passed 3/3 live tests, ~1208 ms

Latest news, announcements and notices published on the official website of WKXB, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_jammin999fm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WKXB

`media.usradio_jammin999fm_pages.search` · `GET /pages` · passed 3/3 live tests, ~1087 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WKXB.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_jammin999fm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WKXB

`media.usradio_jammin999fm_search.search` · `GET /search` · passed 3/3 live tests, ~1797 ms

Search all news and pages on the official website of WKXB and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"competing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_jammin999fm_search.search",
  "inputs": {
    "search": "competing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.jammin999fm.com.


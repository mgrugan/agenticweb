# WNDX

The official website of WNDX: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.939xindy.com
- **API:** https://www.939xindy.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WNDX

`media.usradio_939xindy_news.search` · `GET /posts` · passed 3/3 live tests, ~823 ms

Latest news, announcements and notices published on the official website of WNDX, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_939xindy_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WNDX

`media.usradio_939xindy_pages.search` · `GET /pages` · passed 3/3 live tests, ~1039 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WNDX.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_939xindy_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.939xindy.com.

## Not used

- `/search`: failed live test: empty list


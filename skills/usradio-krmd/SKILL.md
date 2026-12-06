# KRMD-FM

The official website of KRMD-FM: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.krmd.com
- **API:** https://www.krmd.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KRMD-FM

`media.usradio_krmd_news.search` · `GET /posts` · passed 3/3 live tests, ~1062 ms

Latest news, announcements and notices published on the official website of KRMD-FM, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_krmd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KRMD-FM

`media.usradio_krmd_pages.search` · `GET /pages` · passed 3/3 live tests, ~1080 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KRMD-FM.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_krmd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.krmd.com.

## Not used

- `/search`: failed live test: empty list


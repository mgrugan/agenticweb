# KOWZ

The official website of KOWZ: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.kowzfm.com
- **API:** https://www.kowzfm.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KOWZ

`media.usradio_kowzfm_news.search` · `GET /posts` · passed 3/3 live tests, ~3323 ms

Latest news, announcements and notices published on the official website of KOWZ, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_kowzfm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KOWZ

`media.usradio_kowzfm_pages.search` · `GET /pages` · passed 3/3 live tests, ~3902 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KOWZ.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_kowzfm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KOWZ

`media.usradio_kowzfm_search.search` · `GET /search` · passed 3/3 live tests, ~4576 ms

Search all news and pages on the official website of KOWZ and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"october"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_kowzfm_search.search",
  "inputs": {
    "search": "october",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.kowzfm.com.


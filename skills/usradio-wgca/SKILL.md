# WGCA

The official website of WGCA: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://wgca.org
- **API:** https://wgca.org/wp-json/wp/v2
- **robots.txt:** 20 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WGCA

`media.usradio_wgca_news.search` · `GET /posts` · passed 3/3 live tests, ~3664 ms

Latest news, announcements and notices published on the official website of WGCA, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_wgca_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WGCA

`media.usradio_wgca_pages.search` · `GET /pages` · passed 3/3 live tests, ~4103 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WGCA.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_wgca_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WGCA

`media.usradio_wgca_search.search` · `GET /search` · passed 3/3 live tests, ~1155 ms

Search all news and pages on the official website of WGCA and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"blizzard"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_wgca_search.search",
  "inputs": {
    "search": "blizzard",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wgca.org.
Publishes llms.txt.


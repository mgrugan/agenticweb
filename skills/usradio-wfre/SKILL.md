# WFRE

The official website of WFRE: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.wfre.com
- **API:** https://www.wfre.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WFRE

`media.usradio_wfre_news.search` · `GET /posts` · passed 3/3 live tests, ~1093 ms

Latest news, announcements and notices published on the official website of WFRE, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_wfre_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WFRE

`media.usradio_wfre_pages.search` · `GET /pages` · passed 3/3 live tests, ~1095 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WFRE.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_wfre_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WFRE

`media.usradio_wfre_search.search` · `GET /search` · passed 3/3 live tests, ~1102 ms

Search all news and pages on the official website of WFRE and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"house"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_wfre_search.search",
  "inputs": {
    "search": "house",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.wfre.com.


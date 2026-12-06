# WNWN

The official website of WNWN: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://wincountry.com
- **API:** https://wincountry.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WNWN

`media.usradio_wincountry_news.search` · `GET /posts` · passed 3/3 live tests, ~1920 ms

Latest news, announcements and notices published on the official website of WNWN, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_wincountry_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WNWN

`media.usradio_wincountry_pages.search` · `GET /pages` · passed 3/3 live tests, ~1002 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WNWN.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_wincountry_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WNWN

`media.usradio_wincountry_search.search` · `GET /search` · passed 3/3 live tests, ~4608 ms

Search all news and pages on the official website of WNWN and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"zelenskiy"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_wincountry_search.search",
  "inputs": {
    "search": "zelenskiy",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wincountry.com.


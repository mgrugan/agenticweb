# KIYS

The official website of KIYS: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://kissjonesboro.com
- **API:** https://kissjonesboro.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KIYS

`media.usradio_kissjonesbor_news.search` · `GET /posts` · passed 3/3 live tests, ~1185 ms

Latest news, announcements and notices published on the official website of KIYS, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_kissjonesbor_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KIYS

`media.usradio_kissjonesbor_pages.search` · `GET /pages` · passed 3/3 live tests, ~1119 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KIYS.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_kissjonesbor_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KIYS

`media.usradio_kissjonesbor_search.search` · `GET /search` · passed 3/3 live tests, ~1172 ms

Search all news and pages on the official website of KIYS and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"northeast"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_kissjonesbor_search.search",
  "inputs": {
    "search": "northeast",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://kissjonesboro.com.


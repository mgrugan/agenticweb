# KOSI

The official website of KOSI: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://kosi101.com
- **API:** https://kosi101.com/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KOSI

`media.usradio_kosi101_news.search` · `GET /posts` · passed 3/3 live tests, ~1068 ms

Latest news, announcements and notices published on the official website of KOSI, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_kosi101_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KOSI

`media.usradio_kosi101_pages.search` · `GET /pages` · passed 3/3 live tests, ~1048 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KOSI.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_kosi101_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KOSI

`media.usradio_kosi101_search.search` · `GET /search` · passed 3/3 live tests, ~1064 ms

Search all news and pages on the official website of KOSI and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"paramount"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_kosi101_search.search",
  "inputs": {
    "search": "paramount",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://kosi101.com.


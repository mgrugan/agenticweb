# Antenna TV

The official website of Antenna TV: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://antennatv.tv
- **API:** https://antennatv.tv/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Antenna TV

`media.ustv_antennatv_tv_news.search` · `GET /posts` · passed 3/3 live tests, ~1510 ms

Latest news, announcements and notices published on the official website of Antenna TV, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.ustv_antennatv_tv_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Antenna TV

`media.ustv_antennatv_tv_pages.search` · `GET /pages` · passed 3/3 live tests, ~254 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Antenna TV.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.ustv_antennatv_tv_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Antenna TV

`media.ustv_antennatv_tv_search.search` · `GET /search` · passed 3/3 live tests, ~753 ms

Search all news and pages on the official website of Antenna TV and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"linden"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.ustv_antennatv_tv_search.search",
  "inputs": {
    "search": "linden",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://antennatv.tv.


# WMSE

The official website of WMSE: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://wmse.org
- **API:** https://wmse.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WMSE

`media.usradio_wmse_news.search` · `GET /posts` · passed 3/3 live tests, ~2587 ms

Latest news, announcements and notices published on the official website of WMSE, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_wmse_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WMSE

`media.usradio_wmse_pages.search` · `GET /pages` · passed 3/3 live tests, ~4544 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WMSE.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_wmse_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WMSE

`media.usradio_wmse_search.search` · `GET /search` · passed 3/3 live tests, ~3389 ms

Search all news and pages on the official website of WMSE and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"teardrops"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_wmse_search.search",
  "inputs": {
    "search": "teardrops",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wmse.org.
Publishes llms.txt.


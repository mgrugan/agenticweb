# Roswell Daily Record

The official website of Roswell Daily Record: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.rdrnews.com
- **API:** https://www.rdrnews.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Roswell Daily Record

`media.usnews_rdrnews_news.search` · `GET /posts` · passed 3/3 live tests, ~664 ms

Latest news, announcements and notices published on the official website of Roswell Daily Record, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_rdrnews_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Roswell Daily Record

`media.usnews_rdrnews_pages.search` · `GET /pages` · passed 3/3 live tests, ~1055 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Roswell Daily Record.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_rdrnews_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Roswell Daily Record

`media.usnews_rdrnews_search.search` · `GET /search` · passed 3/3 live tests, ~619 ms

Search all news and pages on the official website of Roswell Daily Record and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"represent"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_rdrnews_search.search",
  "inputs": {
    "search": "represent",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.rdrnews.com.


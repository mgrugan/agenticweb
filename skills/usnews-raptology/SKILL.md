# Raptology

The official website of Raptology: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.raptology.com
- **API:** https://www.raptology.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Raptology

`media.usnews_raptology_news.search` · `GET /posts` · passed 3/3 live tests, ~340 ms

Latest news, announcements and notices published on the official website of Raptology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_raptology_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Raptology

`media.usnews_raptology_pages.search` · `GET /pages` · passed 3/3 live tests, ~315 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Raptology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_raptology_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Raptology

`media.usnews_raptology_search.search` · `GET /search` · passed 3/3 live tests, ~853 ms

Search all news and pages on the official website of Raptology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"blends"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_raptology_search.search",
  "inputs": {
    "search": "blends",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.raptology.com.


# San Antonio Current

The official website of San Antonio Current: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.sacurrent.com
- **API:** https://www.sacurrent.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from San Antonio Current

`media.usnews_sacurrent_news.search` · `GET /posts` · passed 3/3 live tests, ~115 ms

Latest news, announcements and notices published on the official website of San Antonio Current, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_sacurrent_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of San Antonio Current

`media.usnews_sacurrent_pages.search` · `GET /pages` · passed 3/3 live tests, ~96 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of San Antonio Current.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_sacurrent_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of San Antonio Current

`media.usnews_sacurrent_search.search` · `GET /search` · passed 3/3 live tests, ~2378 ms

Search all news and pages on the official website of San Antonio Current and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"everything"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_sacurrent_search.search",
  "inputs": {
    "search": "everything",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sacurrent.com.


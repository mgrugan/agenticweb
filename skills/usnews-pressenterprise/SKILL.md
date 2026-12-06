# The Press-Enterprise

The official website of The Press-Enterprise: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.pressenterprise.com
- **API:** https://www.pressenterprise.com/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Press-Enterprise

`media.usnews_pressenterpri_news.search` · `GET /posts` · passed 3/3 live tests, ~1011 ms

Latest news, announcements and notices published on the official website of The Press-Enterprise, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_pressenterpri_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Press-Enterprise

`media.usnews_pressenterpri_pages.search` · `GET /pages` · passed 3/3 live tests, ~474 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Press-Enterprise.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_pressenterpri_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Press-Enterprise

`media.usnews_pressenterpri_search.search` · `GET /search` · passed 3/3 live tests, ~322 ms

Search all news and pages on the official website of The Press-Enterprise and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"championship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_pressenterpri_search.search",
  "inputs": {
    "search": "championship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.pressenterprise.com.


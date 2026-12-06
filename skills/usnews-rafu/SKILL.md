# Rafu Shimpo

The official website of Rafu Shimpo: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://rafu.com
- **API:** https://rafu.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Rafu Shimpo

`media.usnews_rafu_news.search` · `GET /posts` · passed 3/3 live tests, ~359 ms

Latest news, announcements and notices published on the official website of Rafu Shimpo, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_rafu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Rafu Shimpo

`media.usnews_rafu_pages.search` · `GET /pages` · passed 3/3 live tests, ~348 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Rafu Shimpo.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_rafu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Rafu Shimpo

`media.usnews_rafu_search.search` · `GET /search` · passed 3/3 live tests, ~2621 ms

Search all news and pages on the official website of Rafu Shimpo and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"nakamura"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_rafu_search.search",
  "inputs": {
    "search": "nakamura",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://rafu.com.


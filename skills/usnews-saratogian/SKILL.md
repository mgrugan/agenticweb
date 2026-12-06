# The Saratogian

The official website of The Saratogian: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.saratogian.com
- **API:** https://www.saratogian.com/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Saratogian

`media.usnews_saratogian_news.search` · `GET /posts` · passed 3/3 live tests, ~937 ms

Latest news, announcements and notices published on the official website of The Saratogian, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_saratogian_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Saratogian

`media.usnews_saratogian_pages.search` · `GET /pages` · passed 3/3 live tests, ~710 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Saratogian.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_saratogian_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Saratogian

`media.usnews_saratogian_search.search` · `GET /search` · passed 3/3 live tests, ~243 ms

Search all news and pages on the official website of The Saratogian and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"innovation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_saratogian_search.search",
  "inputs": {
    "search": "innovation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.saratogian.com.


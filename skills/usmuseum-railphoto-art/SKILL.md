# Center For Railroad Photography And Art

The official website of Center For Railroad Photography And Art (Madison, WI): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.railphoto-art.org
- **API:** https://www.railphoto-art.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Center For Railroad Photography And Art

`places.usmuseum_railphoto_a_news.search` · `GET /posts` · passed 3/3 live tests, ~924 ms

Latest news, announcements and notices published on the official website of Center For Railroad Photography And Art (Madison, WI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_railphoto_a_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Center For Railroad Photography And Art

`places.usmuseum_railphoto_a_pages.search` · `GET /pages` · passed 3/3 live tests, ~1248 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Center For Railroad Photography And Art (Madison, WI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_railphoto_a_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Center For Railroad Photography …

`places.usmuseum_railphoto_a_search.search` · `GET /search` · passed 3/3 live tests, ~786 ms

Search all news and pages on the official website of Center For Railroad Photography And Art (Madison, WI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"collection"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_railphoto_a_search.search",
  "inputs": {
    "search": "collection",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.railphoto-art.org.


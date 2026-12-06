# Iowa Great Lakes Maritime Museum

The official website of Iowa Great Lakes Maritime Museum (Arnolds Park, IA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://arnoldspark.com
- **API:** https://arnoldspark.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Iowa Great Lakes Maritime Museum

`places.usmuseum_arnoldspark_news.search` · `GET /posts` · passed 3/3 live tests, ~1393 ms

Latest news, announcements and notices published on the official website of Iowa Great Lakes Maritime Museum (Arnolds Park, IA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_arnoldspark_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Iowa Great Lakes Maritime Museum

`places.usmuseum_arnoldspark_pages.search` · `GET /pages` · passed 3/3 live tests, ~6531 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Iowa Great Lakes Maritime Museum (Arnolds Park, IA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_arnoldspark_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Iowa Great Lakes Maritime Museum

`places.usmuseum_arnoldspark_search.search` · `GET /search` · passed 3/3 live tests, ~3328 ms

Search all news and pages on the official website of Iowa Great Lakes Maritime Museum (Arnolds Park, IA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"establishes"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_arnoldspark_search.search",
  "inputs": {
    "search": "establishes",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://arnoldspark.com.


# Milliken Gallery

The official website of Milliken Gallery: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.converse.edu
- **API:** https://www.converse.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Milliken Gallery

`places.usmuseum_converse_news.search` · `GET /posts` · passed 3/3 live tests, ~1897 ms

Latest news, announcements and notices published on the official website of Milliken Gallery, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_converse_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Milliken Gallery

`places.usmuseum_converse_pages.search` · `GET /pages` · passed 3/3 live tests, ~1734 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Milliken Gallery.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_converse_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Milliken Gallery

`places.usmuseum_converse_search.search` · `GET /search` · passed 3/3 live tests, ~2924 ms

Search all news and pages on the official website of Milliken Gallery and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"collaborative"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_converse_search.search",
  "inputs": {
    "search": "collaborative",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.converse.edu.


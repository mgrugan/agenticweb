# Center For American Archeology

The official website of Center For American Archeology: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.caa-archeology.org
- **API:** https://www.caa-archeology.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Center For American Archeology

`places.usmuseum_caa_archeol_news.search` · `GET /posts` · passed 3/3 live tests, ~6064 ms

Latest news, announcements and notices published on the official website of Center For American Archeology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_caa_archeol_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Center For American Archeology

`places.usmuseum_caa_archeol_pages.search` · `GET /pages` · passed 3/3 live tests, ~3727 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Center For American Archeology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_caa_archeol_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Center For American Archeology

`places.usmuseum_caa_archeol_search.search` · `GET /search` · passed 3/3 live tests, ~4654 ms

Search all news and pages on the official website of Center For American Archeology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"archaeology"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_caa_archeol_search.search",
  "inputs": {
    "search": "archaeology",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.caa-archeology.org.


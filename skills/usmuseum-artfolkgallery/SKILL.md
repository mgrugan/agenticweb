# Alabama Folk Art Museum

The official website of Alabama Folk Art Museum: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://artfolkgallery.org
- **API:** https://artfolkgallery.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alabama Folk Art Museum

`places.usmuseum_artfolkgall_news.search` · `GET /posts` · passed 3/3 live tests, ~2724 ms

Latest news, announcements and notices published on the official website of Alabama Folk Art Museum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_artfolkgall_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alabama Folk Art Museum

`places.usmuseum_artfolkgall_pages.search` · `GET /pages` · passed 3/3 live tests, ~1679 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alabama Folk Art Museum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_artfolkgall_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alabama Folk Art Museum

`places.usmuseum_artfolkgall_search.search` · `GET /search` · passed 3/3 live tests, ~4289 ms

Search all news and pages on the official website of Alabama Folk Art Museum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"bateriach"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_artfolkgall_search.search",
  "inputs": {
    "search": "bateriach",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://artfolkgallery.org.


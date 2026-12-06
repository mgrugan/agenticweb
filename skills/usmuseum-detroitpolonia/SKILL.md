# West Side Detroit Polish American Historical Society

The official website of West Side Detroit Polish American Historical Society: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.detroitpolonia.org
- **API:** https://www.detroitpolonia.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from West Side Detroit Polish American Historic…

`places.usmuseum_detroitpolo_news.search` · `GET /posts` · passed 3/3 live tests, ~2118 ms

Latest news, announcements and notices published on the official website of West Side Detroit Polish American Historical Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_detroitpolo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of West Side Detroit Polish American Histo…

`places.usmuseum_detroitpolo_pages.search` · `GET /pages` · passed 3/3 live tests, ~1858 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of West Side Detroit Polish American Historical Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_detroitpolo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of West Side Detroit Polish America…

`places.usmuseum_detroitpolo_search.search` · `GET /search` · passed 3/3 live tests, ~3100 ms

Search all news and pages on the official website of West Side Detroit Polish American Historical Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"historical"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_detroitpolo_search.search",
  "inputs": {
    "search": "historical",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.detroitpolonia.org.


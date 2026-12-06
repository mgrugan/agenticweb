# New Orleans Public Library

The official website of New Orleans Public Library: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://nolalibrary.org
- **API:** https://nolalibrary.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from New Orleans Public Library

`education.uslibrary_nolalibrar_news.search` · `GET /posts` · passed 3/3 live tests, ~338 ms

Latest news, announcements and notices published on the official website of New Orleans Public Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_nolalibrar_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of New Orleans Public Library

`education.uslibrary_nolalibrar_pages.search` · `GET /pages` · passed 3/3 live tests, ~808 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of New Orleans Public Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_nolalibrar_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of New Orleans Public Library

`education.uslibrary_nolalibrar_search.search` · `GET /search` · passed 3/3 live tests, ~1428 ms

Search all news and pages on the official website of New Orleans Public Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"library"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_nolalibrar_search.search",
  "inputs": {
    "search": "library",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nolalibrary.org.


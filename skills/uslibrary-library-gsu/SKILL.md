# Georgia State University Atlanta Campus Library

The official website of Georgia State University Atlanta Campus Library: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://library.gsu.edu
- **API:** https://library.gsu.edu/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Georgia State University Atlanta Campus Li…

`education.uslibrary_library_gs_news.search` · `GET /posts` · passed 3/3 live tests, ~1647 ms

Latest news, announcements and notices published on the official website of Georgia State University Atlanta Campus Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_library_gs_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Georgia State University Atlanta Campus…

`education.uslibrary_library_gs_pages.search` · `GET /pages` · passed 3/3 live tests, ~1198 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Georgia State University Atlanta Campus Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_library_gs_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://library.gsu.edu.

## Not used

- `/search`: failed live test: HTTP 404


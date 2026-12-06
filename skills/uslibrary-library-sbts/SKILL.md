# James P. Boyce Centennial Library

The official website of James P. Boyce Centennial Library: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://library.sbts.edu
- **API:** https://library.sbts.edu/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from James P. Boyce Centennial Library

`education.uslibrary_library_sb_news.search` · `GET /posts` · passed 3/3 live tests, ~1065 ms

Latest news, announcements and notices published on the official website of James P. Boyce Centennial Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_library_sb_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of James P. Boyce Centennial Library

`education.uslibrary_library_sb_pages.search` · `GET /pages` · passed 3/3 live tests, ~1161 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of James P. Boyce Centennial Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_library_sb_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of James P. Boyce Centennial Library

`education.uslibrary_library_sb_search.search` · `GET /search` · passed 3/3 live tests, ~163 ms

Search all news and pages on the official website of James P. Boyce Centennial Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_library_sb_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://library.sbts.edu.


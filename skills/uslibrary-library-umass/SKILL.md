# University of Massachusetts Amherst Libraries

The official website of University of Massachusetts Amherst Libraries: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.library.umass.edu
- **API:** https://www.library.umass.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from University of Massachusetts Amherst Libraries

`education.uslibrary_library_um_news.search` · `GET /posts` · passed 3/3 live tests, ~1049 ms

Latest news, announcements and notices published on the official website of University of Massachusetts Amherst Libraries, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_library_um_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of University of Massachusetts Amherst Lib…

`education.uslibrary_library_um_pages.search` · `GET /pages` · passed 3/3 live tests, ~1155 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of University of Massachusetts Amherst Libraries.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_library_um_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of University of Massachusetts Amhe…

`education.uslibrary_library_um_search.search` · `GET /search` · passed 3/3 live tests, ~271 ms

Search all news and pages on the official website of University of Massachusetts Amherst Libraries and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"libraries"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_library_um_search.search",
  "inputs": {
    "search": "libraries",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.library.umass.edu.


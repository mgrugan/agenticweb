# Dahlgren Memorial Library

The official website of Dahlgren Memorial Library: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://dml.georgetown.edu
- **API:** https://dml.georgetown.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Dahlgren Memorial Library

`education.uslibrary_dml_george_news.search` · `GET /posts` · passed 3/3 live tests, ~1116 ms

Latest news, announcements and notices published on the official website of Dahlgren Memorial Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_dml_george_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Dahlgren Memorial Library

`education.uslibrary_dml_george_pages.search` · `GET /pages` · passed 3/3 live tests, ~671 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Dahlgren Memorial Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_dml_george_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Dahlgren Memorial Library

`education.uslibrary_dml_george_search.search` · `GET /search` · passed 3/3 live tests, ~643 ms

Search all news and pages on the official website of Dahlgren Memorial Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"found"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_dml_george_search.search",
  "inputs": {
    "search": "found",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://dml.georgetown.edu.


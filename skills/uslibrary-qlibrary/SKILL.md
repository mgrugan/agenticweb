# Quatrefoil Library

The official website of Quatrefoil Library: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://qlibrary.org
- **API:** https://qlibrary.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Quatrefoil Library

`education.uslibrary_qlibrary_news.search` · `GET /posts` · passed 3/3 live tests, ~1807 ms

Latest news, announcements and notices published on the official website of Quatrefoil Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_qlibrary_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Quatrefoil Library

`education.uslibrary_qlibrary_pages.search` · `GET /pages` · passed 3/3 live tests, ~480 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Quatrefoil Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_qlibrary_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Quatrefoil Library

`education.uslibrary_qlibrary_search.search` · `GET /search` · passed 3/3 live tests, ~246 ms

Search all news and pages on the official website of Quatrefoil Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"survey"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_qlibrary_search.search",
  "inputs": {
    "search": "survey",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://qlibrary.org.
Publishes llms.txt.


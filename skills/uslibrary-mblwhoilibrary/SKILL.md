# MBLWHOI Library

The official website of MBLWHOI Library: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://mblwhoilibrary.org
- **API:** https://mblwhoilibrary.org/wp-json/wp/v2
- **robots.txt:** 28 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from MBLWHOI Library

`education.uslibrary_mblwhoilib_news.search` · `GET /posts` · passed 3/3 live tests, ~1570 ms

Latest news, announcements and notices published on the official website of MBLWHOI Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_mblwhoilib_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of MBLWHOI Library

`education.uslibrary_mblwhoilib_pages.search` · `GET /pages` · passed 3/3 live tests, ~706 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of MBLWHOI Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_mblwhoilib_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of MBLWHOI Library

`education.uslibrary_mblwhoilib_search.search` · `GET /search` · passed 3/3 live tests, ~1282 ms

Search all news and pages on the official website of MBLWHOI Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"knowledge"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_mblwhoilib_search.search",
  "inputs": {
    "search": "knowledge",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mblwhoilibrary.org.


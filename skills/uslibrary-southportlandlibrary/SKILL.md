# South Portland Public Library

The official website of South Portland Public Library: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.southportlandlibrary.com
- **API:** https://www.southportlandlibrary.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from South Portland Public Library

`education.uslibrary_southportl_news.search` · `GET /posts` · passed 3/3 live tests, ~973 ms

Latest news, announcements and notices published on the official website of South Portland Public Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_southportl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of South Portland Public Library

`education.uslibrary_southportl_pages.search` · `GET /pages` · passed 3/3 live tests, ~715 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of South Portland Public Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_southportl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of South Portland Public Library

`education.uslibrary_southportl_search.search` · `GET /search` · passed 3/3 live tests, ~1859 ms

Search all news and pages on the official website of South Portland Public Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"holidays"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_southportl_search.search",
  "inputs": {
    "search": "holidays",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.southportlandlibrary.com.


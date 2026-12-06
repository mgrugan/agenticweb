# R. Barbara Gitenstein Library

The official website of R. Barbara Gitenstein Library: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://library.tcnj.edu
- **API:** https://library.tcnj.edu/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from R. Barbara Gitenstein Library

`education.uslibrary_library_tc_news.search` · `GET /posts` · passed 3/3 live tests, ~1057 ms

Latest news, announcements and notices published on the official website of R. Barbara Gitenstein Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_library_tc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of R. Barbara Gitenstein Library

`education.uslibrary_library_tc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1161 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of R. Barbara Gitenstein Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_library_tc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of R. Barbara Gitenstein Library

`education.uslibrary_library_tc_search.search` · `GET /search` · passed 3/3 live tests, ~191 ms

Search all news and pages on the official website of R. Barbara Gitenstein Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"gitenstein"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_library_tc_search.search",
  "inputs": {
    "search": "gitenstein",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://library.tcnj.edu.
Publishes llms.txt.


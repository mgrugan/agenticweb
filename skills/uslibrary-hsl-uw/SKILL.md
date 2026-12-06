# University of Washington Health Sciences Library

The official website of University of Washington Health Sciences Library: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://hsl.uw.edu
- **API:** https://hsl.uw.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from University of Washington Health Sciences L…

`education.uslibrary_hsl_uw_news.search` · `GET /posts` · passed 3/3 live tests, ~677 ms

Latest news, announcements and notices published on the official website of University of Washington Health Sciences Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_hsl_uw_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of University of Washington Health Science…

`education.uslibrary_hsl_uw_pages.search` · `GET /pages` · passed 3/3 live tests, ~758 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of University of Washington Health Sciences Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_hsl_uw_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of University of Washington Health …

`education.uslibrary_hsl_uw_search.search` · `GET /search` · passed 3/3 live tests, ~465 ms

Search all news and pages on the official website of University of Washington Health Sciences Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"changes"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_hsl_uw_search.search",
  "inputs": {
    "search": "changes",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://hsl.uw.edu.


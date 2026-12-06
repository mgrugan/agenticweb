# CLOCKSS

The official website of CLOCKSS: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://clockss.org
- **API:** https://clockss.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from CLOCKSS

`education.uslibrary_clockss_news.search` · `GET /posts` · passed 3/3 live tests, ~1343 ms

Latest news, announcements and notices published on the official website of CLOCKSS, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_clockss_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of CLOCKSS

`education.uslibrary_clockss_pages.search` · `GET /pages` · passed 3/3 live tests, ~1034 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of CLOCKSS.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_clockss_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of CLOCKSS

`education.uslibrary_clockss_search.search` · `GET /search` · passed 3/3 live tests, ~1068 ms

Search all news and pages on the official website of CLOCKSS and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"preservation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_clockss_search.search",
  "inputs": {
    "search": "preservation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://clockss.org.


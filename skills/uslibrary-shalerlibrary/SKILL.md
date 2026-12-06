# Shaler North Hills Library

The official website of Shaler North Hills Library: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://shalerlibrary.org
- **API:** https://shalerlibrary.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Shaler North Hills Library

`education.uslibrary_shalerlibr_news.search` · `GET /posts` · passed 3/3 live tests, ~155 ms

Latest news, announcements and notices published on the official website of Shaler North Hills Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_shalerlibr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Shaler North Hills Library

`education.uslibrary_shalerlibr_pages.search` · `GET /pages` · passed 3/3 live tests, ~139 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Shaler North Hills Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_shalerlibr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Shaler North Hills Library

`education.uslibrary_shalerlibr_search.search` · `GET /search` · passed 3/3 live tests, ~133 ms

Search all news and pages on the official website of Shaler North Hills Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"march"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_shalerlibr_search.search",
  "inputs": {
    "search": "march",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://shalerlibrary.org.


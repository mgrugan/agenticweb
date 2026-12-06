# Allegany County Public Schools

The official website of Allegany County Public Schools (Cumberland, MD): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://acpsmd.org
- **API:** https://acpsmd.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Allegany County Public Schools

`education.usk12_acpsmd_news.search` · `GET /posts` · passed 3/3 live tests, ~2406 ms

Latest news, announcements and notices published on the official website of Allegany County Public Schools (Cumberland, MD), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_acpsmd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Allegany County Public Schools

`education.usk12_acpsmd_pages.search` · `GET /pages` · passed 3/3 live tests, ~4810 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Allegany County Public Schools (Cumberland, MD).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_acpsmd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Allegany County Public Schools

`education.usk12_acpsmd_search.search` · `GET /search` · passed 3/3 live tests, ~2712 ms

Search all news and pages on the official website of Allegany County Public Schools (Cumberland, MD) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ceremonies"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_acpsmd_search.search",
  "inputs": {
    "search": "ceremonies",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://acpsmd.org.


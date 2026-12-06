# Christel House DORS

The official website of Christel House DORS (Indianapolis, IN): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.chdors.org
- **API:** https://www.chdors.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Christel House DORS

`education.usk12_chdors_news.search` · `GET /posts` · passed 3/3 live tests, ~2618 ms

Latest news, announcements and notices published on the official website of Christel House DORS (Indianapolis, IN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_chdors_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Christel House DORS

`education.usk12_chdors_pages.search` · `GET /pages` · passed 3/3 live tests, ~3133 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Christel House DORS (Indianapolis, IN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_chdors_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Christel House DORS

`education.usk12_chdors_search.search` · `GET /search` · passed 3/3 live tests, ~3656 ms

Search all news and pages on the official website of Christel House DORS (Indianapolis, IN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"indianapolis"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_chdors_search.search",
  "inputs": {
    "search": "indianapolis",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.chdors.org.


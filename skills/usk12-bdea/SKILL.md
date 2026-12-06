# Boston Day and Evening Academy Charter (District)

The official website of Boston Day and Evening Academy Charter (District) (Roxbury, MA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.bdea.com
- **API:** https://www.bdea.com/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of Boston Day and Evening Academy Charter …

`education.usk12_bdea_pages.search` · `GET /pages` · passed 3/3 live tests, ~3726 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Boston Day and Evening Academy Charter (District) (Roxbury, MA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bdea_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Boston Day and Evening Academy C…

`education.usk12_bdea_search.search` · `GET /search` · passed 3/3 live tests, ~1528 ms

Search all news and pages on the official website of Boston Day and Evening Academy Charter (District) (Roxbury, MA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"determination"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_bdea_search.search",
  "inputs": {
    "search": "determination",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bdea.com.

## Not used

- `/posts`: failed live test: HTTP 403


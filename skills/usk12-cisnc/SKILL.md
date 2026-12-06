# CIS Academy

The official website of CIS Academy (Pembroke, NC): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://cisnc.org
- **API:** https://cisnc.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from CIS Academy

`education.usk12_cisnc_news.search` · `GET /posts` · passed 3/3 live tests, ~3132 ms

Latest news, announcements and notices published on the official website of CIS Academy (Pembroke, NC), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cisnc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of CIS Academy

`education.usk12_cisnc_pages.search` · `GET /pages` · passed 3/3 live tests, ~7198 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of CIS Academy (Pembroke, NC).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cisnc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of CIS Academy

`education.usk12_cisnc_search.search` · `GET /search` · passed 3/3 live tests, ~3220 ms

Search all news and pages on the official website of CIS Academy (Pembroke, NC) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"showing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_cisnc_search.search",
  "inputs": {
    "search": "showing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cisnc.org.


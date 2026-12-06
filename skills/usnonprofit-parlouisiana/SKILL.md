# Public Affairs Research Council of Louisiana

The official website of Public Affairs Research Council of Louisiana: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://parlouisiana.org
- **API:** https://parlouisiana.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Public Affairs Research Council of Louisiana

`social.usnonprofit_parlouis_news.search` · `GET /posts` · passed 3/3 live tests, ~1926 ms

Latest news, announcements and notices published on the official website of Public Affairs Research Council of Louisiana, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_parlouis_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Public Affairs Research Council of Loui…

`social.usnonprofit_parlouis_pages.search` · `GET /pages` · passed 3/3 live tests, ~2806 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Public Affairs Research Council of Louisiana.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_parlouis_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Public Affairs Research Council …

`social.usnonprofit_parlouis_search.search` · `GET /search` · passed 3/3 live tests, ~3853 ms

Search all news and pages on the official website of Public Affairs Research Council of Louisiana and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"louisiana"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_parlouis_search.search",
  "inputs": {
    "search": "louisiana",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://parlouisiana.org.


# 10,000 Degrees

The official website of 10,000 Degrees: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.10000degrees.org
- **API:** https://www.10000degrees.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from 10,000 Degrees

`social.usnonprofit_10000deg_news.search` · `GET /posts` · passed 3/3 live tests, ~1820 ms

Latest news, announcements and notices published on the official website of 10,000 Degrees, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_10000deg_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of 10,000 Degrees

`social.usnonprofit_10000deg_pages.search` · `GET /pages` · passed 3/3 live tests, ~1050 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of 10,000 Degrees.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_10000deg_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of 10,000 Degrees

`social.usnonprofit_10000deg_search.search` · `GET /search` · passed 3/3 live tests, ~1726 ms

Search all news and pages on the official website of 10,000 Degrees and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"multiple"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_10000deg_search.search",
  "inputs": {
    "search": "multiple",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.10000degrees.org.


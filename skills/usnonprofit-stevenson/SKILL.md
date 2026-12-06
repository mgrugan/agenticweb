# Stevenson University

The official website of Stevenson University: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.stevenson.edu
- **API:** https://www.stevenson.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Stevenson University

`social.usnonprofit_stevenso_news.search` · `GET /posts` · passed 3/3 live tests, ~2040 ms

Latest news, announcements and notices published on the official website of Stevenson University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_stevenso_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Stevenson University

`social.usnonprofit_stevenso_pages.search` · `GET /pages` · passed 3/3 live tests, ~2558 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Stevenson University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_stevenso_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.stevenson.edu.
Publishes llms.txt.

## Not used

- `/search`: failed live test: empty list


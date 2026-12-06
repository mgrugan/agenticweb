# EnCorps

The official website of EnCorps: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://encorps.org
- **API:** https://encorps.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from EnCorps

`social.usnonprofit_encorps_news.search` · `GET /posts` · passed 3/3 live tests, ~1039 ms

Latest news, announcements and notices published on the official website of EnCorps, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_encorps_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of EnCorps

`social.usnonprofit_encorps_pages.search` · `GET /pages` · passed 3/3 live tests, ~3712 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of EnCorps.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_encorps_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://encorps.org.

## Not used

- `/search`: failed live test: timeout


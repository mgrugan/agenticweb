# Oregon Right to Life

The official website of Oregon Right to Life: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ortl.org
- **API:** https://www.ortl.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Oregon Right to Life

`social.usnonprofit_ortl_news.search` · `GET /posts` · passed 3/3 live tests, ~2029 ms

Latest news, announcements and notices published on the official website of Oregon Right to Life, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ortl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Oregon Right to Life

`social.usnonprofit_ortl_pages.search` · `GET /pages` · passed 3/3 live tests, ~2751 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Oregon Right to Life.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ortl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ortl.org.
Publishes llms.txt.

## Not used

- `/search`: failed live test: empty list


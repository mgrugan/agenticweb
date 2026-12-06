# County of Currituck

The official website of County of Currituck (Currituck, NC): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.currituckcountync.gov
- **API:** https://www.currituckcountync.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from County of Currituck

`government.usgov_currituckcount_news.search` · `GET /posts` · passed 3/3 live tests, ~1716 ms

Latest news, announcements and notices published on the official website of County of Currituck (Currituck, NC), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_currituckcount_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of County of Currituck

`government.usgov_currituckcount_pages.search` · `GET /pages` · passed 3/3 live tests, ~1357 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of County of Currituck (Currituck, NC).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_currituckcount_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of County of Currituck

`government.usgov_currituckcount_search.search` · `GET /search` · passed 3/3 live tests, ~4438 ms

Search all news and pages on the official website of County of Currituck (Currituck, NC) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"american"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_currituckcount_search.search",
  "inputs": {
    "search": "american",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.currituckcountync.gov.


# St. Mary Parish Government

The official website of St. Mary Parish Government (Franklin, LA): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.stmaryparishla.gov
- **API:** https://www.stmaryparishla.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from St. Mary Parish Government

`government.usgov_stmaryparishla_news.search` · `GET /posts` · passed 3/3 live tests, ~523 ms

Latest news, announcements and notices published on the official website of St. Mary Parish Government (Franklin, LA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_stmaryparishla_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of St. Mary Parish Government

`government.usgov_stmaryparishla_pages.search` · `GET /pages` · passed 3/3 live tests, ~525 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of St. Mary Parish Government (Franklin, LA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_stmaryparishla_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of St. Mary Parish Government

`government.usgov_stmaryparishla_search.search` · `GET /search` · passed 3/3 live tests, ~1149 ms

Search all news and pages on the official website of St. Mary Parish Government (Franklin, LA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"implementation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_stmaryparishla_search.search",
  "inputs": {
    "search": "implementation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.stmaryparishla.gov.


# Constable Ward 2 West Baton Rouge Parish

The official website of Constable Ward 2 West Baton Rouge Parish (BRUSLY, LA): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://constableward2westbatonrouge.gov
- **API:** https://constableward2westbatonrouge.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Constable Ward 2 West Baton Rouge Parish

`government.usgov_constableward2_news.search` · `GET /posts` · passed 3/3 live tests, ~1325 ms

Latest news, announcements and notices published on the official website of Constable Ward 2 West Baton Rouge Parish (BRUSLY, LA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_constableward2_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Constable Ward 2 West Baton Rouge Parish

`government.usgov_constableward2_pages.search` · `GET /pages` · passed 3/3 live tests, ~1353 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Constable Ward 2 West Baton Rouge Parish (BRUSLY, LA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_constableward2_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Constable Ward 2 West Baton Roug…

`government.usgov_constableward2_search.search` · `GET /search` · passed 3/3 live tests, ~987 ms

Search all news and pages on the official website of Constable Ward 2 West Baton Rouge Parish (BRUSLY, LA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"judicial"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_constableward2_search.search",
  "inputs": {
    "search": "judicial",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://constableward2westbatonrouge.gov.


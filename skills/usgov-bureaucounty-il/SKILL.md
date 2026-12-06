# Bureau County

The official website of Bureau County (Princeton, IL): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.bureaucounty-il.gov
- **API:** https://www.bureaucounty-il.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bureau County

`government.usgov_bureaucounty_i_news.search` · `GET /posts` · passed 3/3 live tests, ~1854 ms

Latest news, announcements and notices published on the official website of Bureau County (Princeton, IL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_bureaucounty_i_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bureau County

`government.usgov_bureaucounty_i_pages.search` · `GET /pages` · passed 3/3 live tests, ~2405 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bureau County (Princeton, IL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_bureaucounty_i_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bureau County

`government.usgov_bureaucounty_i_search.search` · `GET /search` · passed 3/3 live tests, ~1106 ms

Search all news and pages on the official website of Bureau County (Princeton, IL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"calendar"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_bureaucounty_i_search.search",
  "inputs": {
    "search": "calendar",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bureaucounty-il.gov.


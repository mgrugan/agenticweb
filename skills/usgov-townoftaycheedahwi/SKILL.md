# TOWN OF TAYCHEEDAH

The official website of TOWN OF TAYCHEEDAH (FOND DU LAC, WI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.townoftaycheedahwi.gov
- **API:** https://www.townoftaycheedahwi.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from TOWN OF TAYCHEEDAH

`government.usgov_townoftaycheed_news.search` · `GET /posts` · passed 3/3 live tests, ~6084 ms

Latest news, announcements and notices published on the official website of TOWN OF TAYCHEEDAH (FOND DU LAC, WI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_townoftaycheed_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of TOWN OF TAYCHEEDAH

`government.usgov_townoftaycheed_pages.search` · `GET /pages` · passed 3/3 live tests, ~3326 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of TOWN OF TAYCHEEDAH (FOND DU LAC, WI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_townoftaycheed_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of TOWN OF TAYCHEEDAH

`government.usgov_townoftaycheed_search.search` · `GET /search` · passed 3/3 live tests, ~4532 ms

Search all news and pages on the official website of TOWN OF TAYCHEEDAH (FOND DU LAC, WI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"elections"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_townoftaycheed_search.search",
  "inputs": {
    "search": "elections",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.townoftaycheedahwi.gov.


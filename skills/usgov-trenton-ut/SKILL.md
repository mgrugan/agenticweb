# Trenton Town

The official website of Trenton Town (Trenton, UT): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.trenton-ut.gov
- **API:** https://www.trenton-ut.gov/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Trenton Town

`government.usgov_trenton_ut_news.search` · `GET /posts` · passed 3/3 live tests, ~4376 ms

Latest news, announcements and notices published on the official website of Trenton Town (Trenton, UT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_trenton_ut_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Trenton Town

`government.usgov_trenton_ut_pages.search` · `GET /pages` · passed 3/3 live tests, ~4067 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Trenton Town (Trenton, UT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_trenton_ut_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Trenton Town

`government.usgov_trenton_ut_search.search` · `GET /search` · passed 3/3 live tests, ~6047 ms

Search all news and pages on the official website of Trenton Town (Trenton, UT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"september"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_trenton_ut_search.search",
  "inputs": {
    "search": "september",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.trenton-ut.gov.


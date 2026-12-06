# City of Alexandria

The official website of City of Alexandria (Alexandria, KY): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.alexandriaky.gov
- **API:** https://www.alexandriaky.gov/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of Alexandria

`government.usgov_alexandriaky_news.search` · `GET /posts` · passed 3/3 live tests, ~4821 ms

Latest news, announcements and notices published on the official website of City of Alexandria (Alexandria, KY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_alexandriaky_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of City of Alexandria

`government.usgov_alexandriaky_pages.search` · `GET /pages` · passed 3/3 live tests, ~3231 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of City of Alexandria (Alexandria, KY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_alexandriaky_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of City of Alexandria

`government.usgov_alexandriaky_search.search` · `GET /search` · passed 3/3 live tests, ~5674 ms

Search all news and pages on the official website of City of Alexandria (Alexandria, KY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"beautification"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_alexandriaky_search.search",
  "inputs": {
    "search": "beautification",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.alexandriaky.gov.


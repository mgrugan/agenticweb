# City of Druid Hills, KY

The official website of City of Druid Hills, KY (Louisville, KY): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.druidhillsky.gov
- **API:** https://www.druidhillsky.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of Druid Hills, KY

`government.usgov_druidhillsky_news.search` · `GET /posts` · passed 3/3 live tests, ~487 ms

Latest news, announcements and notices published on the official website of City of Druid Hills, KY (Louisville, KY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_druidhillsky_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of City of Druid Hills, KY

`government.usgov_druidhillsky_pages.search` · `GET /pages` · passed 3/3 live tests, ~1212 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of City of Druid Hills, KY (Louisville, KY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_druidhillsky_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of City of Druid Hills, KY

`government.usgov_druidhillsky_search.search` · `GET /search` · passed 3/3 live tests, ~3131 ms

Search all news and pages on the official website of City of Druid Hills, KY (Louisville, KY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"information"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_druidhillsky_search.search",
  "inputs": {
    "search": "information",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.druidhillsky.gov.


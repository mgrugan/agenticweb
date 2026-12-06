# Town of North Providence

The official website of Town of North Providence (North Providence, RI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.northprovidenceri.gov
- **API:** https://www.northprovidenceri.gov/wp-json/wp/v2
- **robots.txt:** 29 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Town of North Providence

`government.usgov_northprovidenc_news.search` · `GET /posts` · passed 3/3 live tests, ~2914 ms

Latest news, announcements and notices published on the official website of Town of North Providence (North Providence, RI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_northprovidenc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Town of North Providence

`government.usgov_northprovidenc_pages.search` · `GET /pages` · passed 3/3 live tests, ~4223 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Town of North Providence (North Providence, RI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_northprovidenc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Town of North Providence

`government.usgov_northprovidenc_search.search` · `GET /search` · passed 3/3 live tests, ~2365 ms

Search all news and pages on the official website of Town of North Providence (North Providence, RI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"residents"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_northprovidenc_search.search",
  "inputs": {
    "search": "residents",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.northprovidenceri.gov.
Publishes llms.txt.


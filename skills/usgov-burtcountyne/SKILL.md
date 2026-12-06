# Burt County, NE

The official website of Burt County, NE (Tekamah, NE): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.burtcountyne.gov
- **API:** https://www.burtcountyne.gov/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Burt County, NE

`government.usgov_burtcountyne_news.search` · `GET /posts` · passed 3/3 live tests, ~3500 ms

Latest news, announcements and notices published on the official website of Burt County, NE (Tekamah, NE), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_burtcountyne_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Burt County, NE

`government.usgov_burtcountyne_pages.search` · `GET /pages` · passed 3/3 live tests, ~3002 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Burt County, NE (Tekamah, NE).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_burtcountyne_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Burt County, NE

`government.usgov_burtcountyne_search.search` · `GET /search` · passed 3/3 live tests, ~3556 ms

Search all news and pages on the official website of Burt County, NE (Tekamah, NE) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"supervisors"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_burtcountyne_search.search",
  "inputs": {
    "search": "supervisors",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.burtcountyne.gov.


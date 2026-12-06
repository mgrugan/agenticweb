# Custer County

The official website of Custer County (Broken Bow, NE): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.custercountyne.gov
- **API:** https://www.custercountyne.gov/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Custer County

`government.usgov_custercountyne_news.search` · `GET /posts` · passed 3/3 live tests, ~1440 ms

Latest news, announcements and notices published on the official website of Custer County (Broken Bow, NE), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_custercountyne_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Custer County

`government.usgov_custercountyne_pages.search` · `GET /pages` · passed 3/3 live tests, ~1580 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Custer County (Broken Bow, NE).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_custercountyne_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Custer County

`government.usgov_custercountyne_search.search` · `GET /search` · passed 3/3 live tests, ~1674 ms

Search all news and pages on the official website of Custer County (Broken Bow, NE) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"website"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_custercountyne_search.search",
  "inputs": {
    "search": "website",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.custercountyne.gov.


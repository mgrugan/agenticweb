# Eureka Township

The official website of Eureka Township (Farmington, MN): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.eurekamn.gov
- **API:** https://www.eurekamn.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Eureka Township

`government.usgov_eurekamn_news.search` · `GET /posts` · passed 3/3 live tests, ~545 ms

Latest news, announcements and notices published on the official website of Eureka Township (Farmington, MN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_eurekamn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Eureka Township

`government.usgov_eurekamn_pages.search` · `GET /pages` · passed 3/3 live tests, ~1443 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Eureka Township (Farmington, MN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_eurekamn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Eureka Township

`government.usgov_eurekamn_search.search` · `GET /search` · passed 3/3 live tests, ~1417 ms

Search all news and pages on the official website of Eureka Township (Farmington, MN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"special"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_eurekamn_search.search",
  "inputs": {
    "search": "special",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.eurekamn.gov.


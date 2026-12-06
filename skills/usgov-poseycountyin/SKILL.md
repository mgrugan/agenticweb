# Posey County

The official website of Posey County (Mount Vernon, IN): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.poseycountyin.gov
- **API:** https://www.poseycountyin.gov/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Posey County

`government.usgov_poseycountyin_news.search` · `GET /posts` · passed 3/3 live tests, ~1199 ms

Latest news, announcements and notices published on the official website of Posey County (Mount Vernon, IN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_poseycountyin_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Posey County

`government.usgov_poseycountyin_pages.search` · `GET /pages` · passed 3/3 live tests, ~5273 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Posey County (Mount Vernon, IN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_poseycountyin_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Posey County

`government.usgov_poseycountyin_search.search` · `GET /search` · passed 3/3 live tests, ~2130 ms

Search all news and pages on the official website of Posey County (Mount Vernon, IN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"unofficial"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_poseycountyin_search.search",
  "inputs": {
    "search": "unofficial",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.poseycountyin.gov.


# Boone County, Nebraska

The official website of Boone County, Nebraska (Albion, NE): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://boonecountyne.gov
- **API:** https://boonecountyne.gov/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Boone County, Nebraska

`government.usgov_boonecountyne_news.search` · `GET /posts` · passed 3/3 live tests, ~1761 ms

Latest news, announcements and notices published on the official website of Boone County, Nebraska (Albion, NE), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_boonecountyne_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Boone County, Nebraska

`government.usgov_boonecountyne_pages.search` · `GET /pages` · passed 3/3 live tests, ~3154 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Boone County, Nebraska (Albion, NE).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_boonecountyne_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Boone County, Nebraska

`government.usgov_boonecountyne_search.search` · `GET /search` · passed 3/3 live tests, ~1845 ms

Search all news and pages on the official website of Boone County, Nebraska (Albion, NE) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"conditional"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_boonecountyne_search.search",
  "inputs": {
    "search": "conditional",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://boonecountyne.gov.


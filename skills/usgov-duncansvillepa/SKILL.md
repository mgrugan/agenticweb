# Duncansville Borough

The official website of Duncansville Borough (DUNCANSVILLE, PA): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://duncansvillepa.gov
- **API:** https://duncansvillepa.gov/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Duncansville Borough

`government.usgov_duncansvillepa_news.search` · `GET /posts` · passed 3/3 live tests, ~4820 ms

Latest news, announcements and notices published on the official website of Duncansville Borough (DUNCANSVILLE, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_duncansvillepa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Duncansville Borough

`government.usgov_duncansvillepa_pages.search` · `GET /pages` · passed 3/3 live tests, ~2718 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Duncansville Borough (DUNCANSVILLE, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_duncansvillepa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Duncansville Borough

`government.usgov_duncansvillepa_search.search` · `GET /search` · passed 3/3 live tests, ~3765 ms

Search all news and pages on the official website of Duncansville Borough (DUNCANSVILLE, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"opening"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_duncansvillepa_search.search",
  "inputs": {
    "search": "opening",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://duncansvillepa.gov.


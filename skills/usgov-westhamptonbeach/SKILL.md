# Incorporated Village of Westhampton Beach

The official website of Incorporated Village of Westhampton Beach (Westhampton Beach, NY): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.westhamptonbeach.gov
- **API:** https://www.westhamptonbeach.gov/wp-json/wp/v2
- **robots.txt:** 10 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Incorporated Village of Westhampton Beach

`government.usgov_westhamptonbea_news.search` · `GET /posts` · passed 3/3 live tests, ~1480 ms

Latest news, announcements and notices published on the official website of Incorporated Village of Westhampton Beach (Westhampton Beach, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_westhamptonbea_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Incorporated Village of Westhampton Beach

`government.usgov_westhamptonbea_pages.search` · `GET /pages` · passed 3/3 live tests, ~2744 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Incorporated Village of Westhampton Beach (Westhampton Beach, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_westhamptonbea_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.westhamptonbeach.gov.

## Not used

- `/search`: failed live test: not JSON


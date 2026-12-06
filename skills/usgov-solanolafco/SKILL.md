# Solano County LAFCO

The official website of Solano County LAFCO (Fairfield, CA): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://solanolafco.gov
- **API:** https://solanolafco.gov/wp-json/wp/v2
- **robots.txt:** 11 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Solano County LAFCO

`government.usgov_solanolafco_news.search` · `GET /posts` · passed 3/3 live tests, ~1224 ms

Latest news, announcements and notices published on the official website of Solano County LAFCO (Fairfield, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_solanolafco_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Solano County LAFCO

`government.usgov_solanolafco_pages.search` · `GET /pages` · passed 3/3 live tests, ~5787 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Solano County LAFCO (Fairfield, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_solanolafco_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://solanolafco.gov.

## Not used

- `/search`: failed live test: not JSON


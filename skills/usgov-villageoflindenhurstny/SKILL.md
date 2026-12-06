# Incorporated Village of Lindenhurst

The official website of Incorporated Village of Lindenhurst (Lindenhurst, NY): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://villageoflindenhurstny.gov
- **API:** https://villageoflindenhurstny.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Incorporated Village of Lindenhurst

`government.usgov_villageoflinde_news.search` · `GET /posts` · passed 3/3 live tests, ~2348 ms

Latest news, announcements and notices published on the official website of Incorporated Village of Lindenhurst (Lindenhurst, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_villageoflinde_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Incorporated Village of Lindenhurst

`government.usgov_villageoflinde_pages.search` · `GET /pages` · passed 3/3 live tests, ~2707 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Incorporated Village of Lindenhurst (Lindenhurst, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_villageoflinde_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Incorporated Village of Lindenhurst

`government.usgov_villageoflinde_search.search` · `GET /search` · passed 3/3 live tests, ~1995 ms

Search all news and pages on the official website of Incorporated Village of Lindenhurst (Lindenhurst, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"referendum"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_villageoflinde_search.search",
  "inputs": {
    "search": "referendum",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://villageoflindenhurstny.gov.


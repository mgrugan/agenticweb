# Village of Morley

The official website of Village of Morley (Morley, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://villageofmorleymi.gov
- **API:** https://villageofmorleymi.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of Village of Morley

`government.usgov_villageofmorle_pages.search` · `GET /pages` · passed 3/3 live tests, ~8885 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Village of Morley (Morley, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_villageofmorle_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Village of Morley

`government.usgov_villageofmorle_search.search` · `GET /search` · passed 3/3 live tests, ~3077 ms

Search all news and pages on the official website of Village of Morley (Morley, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"energy"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_villageofmorle_search.search",
  "inputs": {
    "search": "energy",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://villageofmorleymi.gov.

## Not used

- `/posts`: failed live test: HTTP 500


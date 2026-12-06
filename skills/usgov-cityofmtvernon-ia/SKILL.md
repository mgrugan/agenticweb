# City of Mount Vernon

The official website of City of Mount Vernon (Mount Vernon, IA): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://cityofmtvernon-ia.gov
- **API:** https://cityofmtvernon-ia.gov/wp-json/wp/v2
- **robots.txt:** 14 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of Mount Vernon

`government.usgov_cityofmtvernon_news.search` · `GET /posts` · passed 3/3 live tests, ~3858 ms

Latest news, announcements and notices published on the official website of City of Mount Vernon (Mount Vernon, IA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_cityofmtvernon_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of City of Mount Vernon

`government.usgov_cityofmtvernon_pages.search` · `GET /pages` · passed 3/3 live tests, ~2716 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of City of Mount Vernon (Mount Vernon, IA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_cityofmtvernon_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of City of Mount Vernon

`government.usgov_cityofmtvernon_search.search` · `GET /search` · passed 3/3 live tests, ~2706 ms

Search all news and pages on the official website of City of Mount Vernon (Mount Vernon, IA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"detonation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_cityofmtvernon_search.search",
  "inputs": {
    "search": "detonation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cityofmtvernon-ia.gov.


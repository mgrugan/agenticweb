# Tobyhanna Township

The official website of Tobyhanna Township (Pocono Pines, PA): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://tobyhannatownshippa.gov
- **API:** https://tobyhannatownshippa.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Tobyhanna Township

`government.usgov_tobyhannatowns_news.search` · `GET /posts` · passed 3/3 live tests, ~3126 ms

Latest news, announcements and notices published on the official website of Tobyhanna Township (Pocono Pines, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_tobyhannatowns_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Tobyhanna Township

`government.usgov_tobyhannatowns_pages.search` · `GET /pages` · passed 3/3 live tests, ~1788 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Tobyhanna Township (Pocono Pines, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_tobyhannatowns_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Tobyhanna Township

`government.usgov_tobyhannatowns_search.search` · `GET /search` · passed 3/3 live tests, ~1091 ms

Search all news and pages on the official website of Tobyhanna Township (Pocono Pines, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"supervisors"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_tobyhannatowns_search.search",
  "inputs": {
    "search": "supervisors",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://tobyhannatownshippa.gov.


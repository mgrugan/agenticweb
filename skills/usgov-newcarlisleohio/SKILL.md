# City of New Carlisle

The official website of City of New Carlisle (New Carlisle, OH): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://newcarlisleohio.gov
- **API:** https://newcarlisleohio.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of New Carlisle

`government.usgov_newcarlisleohi_news.search` · `GET /posts` · passed 3/3 live tests, ~1044 ms

Latest news, announcements and notices published on the official website of City of New Carlisle (New Carlisle, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_newcarlisleohi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of City of New Carlisle

`government.usgov_newcarlisleohi_pages.search` · `GET /pages` · passed 3/3 live tests, ~1036 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of City of New Carlisle (New Carlisle, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_newcarlisleohi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of City of New Carlisle

`government.usgov_newcarlisleohi_search.search` · `GET /search` · passed 3/3 live tests, ~870 ms

Search all news and pages on the official website of City of New Carlisle (New Carlisle, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"position"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_newcarlisleohi_search.search",
  "inputs": {
    "search": "position",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://newcarlisleohio.gov.


# Box Butte County

The official website of Box Butte County (Alliance, NE): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.boxbuttecountyne.gov
- **API:** https://www.boxbuttecountyne.gov/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Box Butte County

`government.usgov_boxbuttecounty_news.search` · `GET /posts` · passed 3/3 live tests, ~1033 ms

Latest news, announcements and notices published on the official website of Box Butte County (Alliance, NE), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_boxbuttecounty_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Box Butte County

`government.usgov_boxbuttecounty_pages.search` · `GET /pages` · passed 3/3 live tests, ~4571 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Box Butte County (Alliance, NE).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_boxbuttecounty_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Box Butte County

`government.usgov_boxbuttecounty_search.search` · `GET /search` · passed 3/3 live tests, ~1859 ms

Search all news and pages on the official website of Box Butte County (Alliance, NE) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"increases"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_boxbuttecounty_search.search",
  "inputs": {
    "search": "increases",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.boxbuttecountyne.gov.


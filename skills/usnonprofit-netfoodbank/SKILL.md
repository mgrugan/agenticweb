# Second Harvest Food Bank of Northeast Tennessee

The official website of Second Harvest Food Bank of Northeast Tennessee: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://netfoodbank.org
- **API:** https://netfoodbank.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Second Harvest Food Bank of Northeast Tenn…

`social.usnonprofit_netfoodb_news.search` · `GET /posts` · passed 3/3 live tests, ~1682 ms

Latest news, announcements and notices published on the official website of Second Harvest Food Bank of Northeast Tennessee, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_netfoodb_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Second Harvest Food Bank of Northeast T…

`social.usnonprofit_netfoodb_pages.search` · `GET /pages` · passed 3/3 live tests, ~4767 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Second Harvest Food Bank of Northeast Tennessee.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_netfoodb_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Second Harvest Food Bank of Nort…

`social.usnonprofit_netfoodb_search.search` · `GET /search` · passed 3/3 live tests, ~2878 ms

Search all news and pages on the official website of Second Harvest Food Bank of Northeast Tennessee and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"recognizing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_netfoodb_search.search",
  "inputs": {
    "search": "recognizing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://netfoodbank.org.


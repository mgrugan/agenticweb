# Community Harvest Food Bank of Northeast Indiana

The official website of Community Harvest Food Bank of Northeast Indiana: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.communityharvest.org
- **API:** https://www.communityharvest.org/wp-json/wp/v2
- **robots.txt:** 10 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Harvest Food Bank of Northeast I…

`social.usnonprofit_communit_news.search` · `GET /posts` · passed 3/3 live tests, ~1146 ms

Latest news, announcements and notices published on the official website of Community Harvest Food Bank of Northeast Indiana, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_communit_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Harvest Food Bank of Northeas…

`social.usnonprofit_communit_pages.search` · `GET /pages` · passed 3/3 live tests, ~1122 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Harvest Food Bank of Northeast Indiana.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_communit_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community Harvest Food Bank of N…

`social.usnonprofit_communit_search.search` · `GET /search` · passed 3/3 live tests, ~808 ms

Search all news and pages on the official website of Community Harvest Food Bank of Northeast Indiana and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"turkey"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_communit_search.search",
  "inputs": {
    "search": "turkey",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.communityharvest.org.


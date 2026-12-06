# Second Harvest Northern Lakes Food Bank

The official website of Second Harvest Northern Lakes Food Bank: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.northernlakesfoodbank.org
- **API:** https://www.northernlakesfoodbank.org/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Second Harvest Northern Lakes Food Bank

`social.usnonprofit_northern_news.search` · `GET /posts` · passed 3/3 live tests, ~1558 ms

Latest news, announcements and notices published on the official website of Second Harvest Northern Lakes Food Bank, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_northern_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Second Harvest Northern Lakes Food Bank

`social.usnonprofit_northern_pages.search` · `GET /pages` · passed 3/3 live tests, ~900 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Second Harvest Northern Lakes Food Bank.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_northern_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Second Harvest Northern Lakes Fo…

`social.usnonprofit_northern_search.search` · `GET /search` · passed 3/3 live tests, ~868 ms

Search all news and pages on the official website of Second Harvest Northern Lakes Food Bank and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thanksgiving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_northern_search.search",
  "inputs": {
    "search": "thanksgiving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.northernlakesfoodbank.org.


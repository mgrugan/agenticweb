# Town of South Coffeyville Oklahoma

The official website of Town of South Coffeyville Oklahoma (South Coffeyville, OK): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://southcoffeyvilleok.gov
- **API:** https://southcoffeyvilleok.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Town of South Coffeyville Oklahoma

`government.usgov_southcoffeyvil_news.search` · `GET /posts` · passed 3/3 live tests, ~1675 ms

Latest news, announcements and notices published on the official website of Town of South Coffeyville Oklahoma (South Coffeyville, OK), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_southcoffeyvil_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Town of South Coffeyville Oklahoma

`government.usgov_southcoffeyvil_pages.search` · `GET /pages` · passed 3/3 live tests, ~4155 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Town of South Coffeyville Oklahoma (South Coffeyville, OK).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_southcoffeyvil_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Town of South Coffeyville Oklahoma

`government.usgov_southcoffeyvil_search.search` · `GET /search` · passed 3/3 live tests, ~414 ms

Search all news and pages on the official website of Town of South Coffeyville Oklahoma (South Coffeyville, OK) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"lunches"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_southcoffeyvil_search.search",
  "inputs": {
    "search": "lunches",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://southcoffeyvilleok.gov.
Publishes llms.txt.


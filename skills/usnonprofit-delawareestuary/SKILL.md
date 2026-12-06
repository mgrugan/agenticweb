# Partnership for the Delaware Estuary

The official website of Partnership for the Delaware Estuary: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.delawareestuary.org
- **API:** https://www.delawareestuary.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Partnership for the Delaware Estuary

`social.usnonprofit_delaware_news.search` · `GET /posts` · passed 3/3 live tests, ~1719 ms

Latest news, announcements and notices published on the official website of Partnership for the Delaware Estuary, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_delaware_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Partnership for the Delaware Estuary

`social.usnonprofit_delaware_pages.search` · `GET /pages` · passed 3/3 live tests, ~2180 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Partnership for the Delaware Estuary.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_delaware_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Partnership for the Delaware Est…

`social.usnonprofit_delaware_search.search` · `GET /search` · passed 3/3 live tests, ~1515 ms

Search all news and pages on the official website of Partnership for the Delaware Estuary and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebrates"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_delaware_search.search",
  "inputs": {
    "search": "celebrates",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.delawareestuary.org.
Publishes llms.txt.


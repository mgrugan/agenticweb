# Flower City Chaplain Corps

The official website of Flower City Chaplain Corps: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.flowercitychaplains.org
- **API:** https://www.flowercitychaplains.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Flower City Chaplain Corps

`social.usnonprofit_flowerci_news.search` · `GET /posts` · passed 3/3 live tests, ~1393 ms

Latest news, announcements and notices published on the official website of Flower City Chaplain Corps, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_flowerci_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Flower City Chaplain Corps

`social.usnonprofit_flowerci_pages.search` · `GET /pages` · passed 3/3 live tests, ~1118 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Flower City Chaplain Corps.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_flowerci_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Flower City Chaplain Corps

`social.usnonprofit_flowerci_search.search` · `GET /search` · passed 3/3 live tests, ~2341 ms

Search all news and pages on the official website of Flower City Chaplain Corps and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"project"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_flowerci_search.search",
  "inputs": {
    "search": "project",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.flowercitychaplains.org.


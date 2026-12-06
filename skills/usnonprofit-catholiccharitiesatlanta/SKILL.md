# Catholic Charities Atlanta

The official website of Catholic Charities Atlanta: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://catholiccharitiesatlanta.org
- **API:** https://catholiccharitiesatlanta.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Catholic Charities Atlanta

`social.usnonprofit_catholic_news.search` · `GET /posts` · passed 3/3 live tests, ~1966 ms

Latest news, announcements and notices published on the official website of Catholic Charities Atlanta, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_catholic_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Catholic Charities Atlanta

`social.usnonprofit_catholic_pages.search` · `GET /pages` · passed 3/3 live tests, ~1257 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Catholic Charities Atlanta.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_catholic_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Catholic Charities Atlanta

`social.usnonprofit_catholic_search.search` · `GET /search` · passed 3/3 live tests, ~1039 ms

Search all news and pages on the official website of Catholic Charities Atlanta and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"connections"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_catholic_search.search",
  "inputs": {
    "search": "connections",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://catholiccharitiesatlanta.org.


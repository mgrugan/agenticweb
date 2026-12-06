# Central Illinois Foodbank

The official website of Central Illinois Foodbank: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://centralilfoodbank.org
- **API:** https://centralilfoodbank.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Central Illinois Foodbank

`social.usnonprofit_centrali_news.search` · `GET /posts` · passed 3/3 live tests, ~1003 ms

Latest news, announcements and notices published on the official website of Central Illinois Foodbank, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_centrali_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Central Illinois Foodbank

`social.usnonprofit_centrali_pages.search` · `GET /pages` · passed 3/3 live tests, ~2545 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Central Illinois Foodbank.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_centrali_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Central Illinois Foodbank

`social.usnonprofit_centrali_search.search` · `GET /search` · passed 3/3 live tests, ~3356 ms

Search all news and pages on the official website of Central Illinois Foodbank and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"communities"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_centrali_search.search",
  "inputs": {
    "search": "communities",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://centralilfoodbank.org.


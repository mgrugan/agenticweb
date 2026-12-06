# Alliance for California Traditional Arts

The official website of Alliance for California Traditional Arts: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://actaonline.org
- **API:** https://actaonline.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alliance for California Traditional Arts

`social.usnonprofit_actaonli_news.search` · `GET /posts` · passed 3/3 live tests, ~1790 ms

Latest news, announcements and notices published on the official website of Alliance for California Traditional Arts, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_actaonli_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alliance for California Traditional Arts

`social.usnonprofit_actaonli_pages.search` · `GET /pages` · passed 3/3 live tests, ~2154 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alliance for California Traditional Arts.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_actaonli_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alliance for California Traditio…

`social.usnonprofit_actaonli_search.search` · `GET /search` · passed 3/3 live tests, ~336 ms

Search all news and pages on the official website of Alliance for California Traditional Arts and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"announcing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_actaonli_search.search",
  "inputs": {
    "search": "announcing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://actaonline.org.


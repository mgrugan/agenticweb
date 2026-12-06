# Organic Crop Improvement Association

The official website of Organic Crop Improvement Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ocia.org
- **API:** https://ocia.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Organic Crop Improvement Association

`social.usnonprofit_ocia_news.search` · `GET /posts` · passed 3/3 live tests, ~2409 ms

Latest news, announcements and notices published on the official website of Organic Crop Improvement Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ocia_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Organic Crop Improvement Association

`social.usnonprofit_ocia_pages.search` · `GET /pages` · passed 3/3 live tests, ~2601 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Organic Crop Improvement Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ocia_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Organic Crop Improvement Associa…

`social.usnonprofit_ocia_search.search` · `GET /search` · passed 3/3 live tests, ~2230 ms

Search all news and pages on the official website of Organic Crop Improvement Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"communicator"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ocia_search.search",
  "inputs": {
    "search": "communicator",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ocia.org.


# Computer & Communications Industry Association

The official website of Computer & Communications Industry Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ccianet.org
- **API:** https://ccianet.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Computer & Communications Industry Associa…

`social.usnonprofit_ccianet_news.search` · `GET /posts` · passed 3/3 live tests, ~1471 ms

Latest news, announcements and notices published on the official website of Computer & Communications Industry Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ccianet_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Computer & Communications Industry Asso…

`social.usnonprofit_ccianet_pages.search` · `GET /pages` · passed 3/3 live tests, ~1503 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Computer & Communications Industry Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ccianet_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Computer & Communications Indust…

`social.usnonprofit_ccianet_search.search` · `GET /search` · passed 3/3 live tests, ~556 ms

Search all news and pages on the official website of Computer & Communications Industry Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"packaging"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ccianet_search.search",
  "inputs": {
    "search": "packaging",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ccianet.org.
Publishes llms.txt.


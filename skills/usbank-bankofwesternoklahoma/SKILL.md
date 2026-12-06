# Bank of Western Oklahoma

The official website of Bank of Western Oklahoma (Elk City, OK): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://bankofwesternoklahoma.com
- **API:** https://bankofwesternoklahoma.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bank of Western Oklahoma

`finance.usbank_bankofwestern_news.search` · `GET /posts` · passed 3/3 live tests, ~2448 ms

Latest news, announcements and notices published on the official website of Bank of Western Oklahoma (Elk City, OK), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankofwestern_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bank of Western Oklahoma

`finance.usbank_bankofwestern_pages.search` · `GET /pages` · passed 3/3 live tests, ~1387 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bank of Western Oklahoma (Elk City, OK).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankofwestern_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bank of Western Oklahoma

`finance.usbank_bankofwestern_search.search` · `GET /search` · passed 3/3 live tests, ~2374 ms

Search all news and pages on the official website of Bank of Western Oklahoma (Elk City, OK) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_bankofwestern_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bankofwesternoklahoma.com.


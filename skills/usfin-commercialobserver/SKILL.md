# Commercial Observer

The official website of Commercial Observer: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://commercialobserver.com
- **API:** https://commercialobserver.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Commercial Observer

`finance.usfin_commercialobse_news.search` · `GET /posts` · passed 3/3 live tests, ~567 ms

Latest news, announcements and notices published on the official website of Commercial Observer, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_commercialobse_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Commercial Observer

`finance.usfin_commercialobse_pages.search` · `GET /pages` · passed 3/3 live tests, ~803 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Commercial Observer.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_commercialobse_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Commercial Observer

`finance.usfin_commercialobse_search.search` · `GET /search` · passed 3/3 live tests, ~778 ms

Search all news and pages on the official website of Commercial Observer and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"wonderful"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_commercialobse_search.search",
  "inputs": {
    "search": "wonderful",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://commercialobserver.com.


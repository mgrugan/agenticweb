# The First State Bank of Red Wing

The official website of The First State Bank of Red Wing (Red Wing, MN): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.firststatebankredwing.com
- **API:** https://www.firststatebankredwing.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The First State Bank of Red Wing

`finance.usbank_firststateban_news.search` · `GET /posts` · passed 3/3 live tests, ~2721 ms

Latest news, announcements and notices published on the official website of The First State Bank of Red Wing (Red Wing, MN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_firststateban_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The First State Bank of Red Wing

`finance.usbank_firststateban_pages.search` · `GET /pages` · passed 3/3 live tests, ~1403 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The First State Bank of Red Wing (Red Wing, MN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_firststateban_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The First State Bank of Red Wing

`finance.usbank_firststateban_search.search` · `GET /search` · passed 3/3 live tests, ~1058 ms

Search all news and pages on the official website of The First State Bank of Red Wing (Red Wing, MN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"laoreet"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_firststateban_search.search",
  "inputs": {
    "search": "laoreet",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.firststatebankredwing.com.


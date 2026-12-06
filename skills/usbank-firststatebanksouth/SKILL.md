# First State Bank of the South, Inc.

The official website of First State Bank of the South, Inc. (Sulligent, AL): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.firststatebanksouth.com
- **API:** https://www.firststatebanksouth.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from First State Bank of the South, Inc

`finance.usbank_firststateban_news.search` · `GET /posts` · passed 3/3 live tests, ~2618 ms

Latest news, announcements and notices published on the official website of First State Bank of the South, Inc. (Sulligent, AL), newest first. Add search words to narrow them down.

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

### Find pages on the official website of First State Bank of the South, Inc

`finance.usbank_firststateban_pages.search` · `GET /pages` · passed 3/3 live tests, ~4842 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of First State Bank of the South, Inc. (Sulligent, AL).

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

### Search everything on the official website of First State Bank of the South, Inc

`finance.usbank_firststateban_search.search` · `GET /search` · passed 3/3 live tests, ~3976 ms

Search all news and pages on the official website of First State Bank of the South, Inc. (Sulligent, AL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_firststateban_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.firststatebanksouth.com.


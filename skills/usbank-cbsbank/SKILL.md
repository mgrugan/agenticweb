# CB&S Bank, Inc.

The official website of CB&S Bank, Inc. (Russellville, AL): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.cbsbank.com
- **API:** https://www.cbsbank.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from CB&S Bank, Inc

`finance.usbank_cbsbank_news.search` · `GET /posts` · passed 3/3 live tests, ~1165 ms

Latest news, announcements and notices published on the official website of CB&S Bank, Inc. (Russellville, AL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_cbsbank_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of CB&S Bank, Inc

`finance.usbank_cbsbank_pages.search` · `GET /pages` · passed 3/3 live tests, ~1556 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of CB&S Bank, Inc. (Russellville, AL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_cbsbank_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of CB&S Bank, Inc

`finance.usbank_cbsbank_search.search` · `GET /search` · passed 3/3 live tests, ~1588 ms

Search all news and pages on the official website of CB&S Bank, Inc. (Russellville, AL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"executive"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_cbsbank_search.search",
  "inputs": {
    "search": "executive",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cbsbank.com.


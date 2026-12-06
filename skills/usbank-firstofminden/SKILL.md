# First Bank and Trust Company

The official website of First Bank and Trust Company (Minden, NE): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.firstofminden.com
- **API:** https://www.firstofminden.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from First Bank and Trust Company

`finance.usbank_firstofminden_news.search` · `GET /posts` · passed 3/3 live tests, ~1697 ms

Latest news, announcements and notices published on the official website of First Bank and Trust Company (Minden, NE), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_firstofminden_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of First Bank and Trust Company

`finance.usbank_firstofminden_pages.search` · `GET /pages` · passed 3/3 live tests, ~2081 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of First Bank and Trust Company (Minden, NE).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_firstofminden_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of First Bank and Trust Company

`finance.usbank_firstofminden_search.search` · `GET /search` · passed 3/3 live tests, ~4964 ms

Search all news and pages on the official website of First Bank and Trust Company (Minden, NE) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mortgage"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_firstofminden_search.search",
  "inputs": {
    "search": "mortgage",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.firstofminden.com.


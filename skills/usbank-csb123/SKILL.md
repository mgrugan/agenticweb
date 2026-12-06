# Central State Bank

The official website of Central State Bank (Clayton, IL): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.csb123.com
- **API:** https://www.csb123.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Central State Bank

`finance.usbank_csb123_news.search` · `GET /posts` · passed 3/3 live tests, ~1474 ms

Latest news, announcements and notices published on the official website of Central State Bank (Clayton, IL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_csb123_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Central State Bank

`finance.usbank_csb123_pages.search` · `GET /pages` · passed 3/3 live tests, ~1832 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Central State Bank (Clayton, IL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_csb123_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Central State Bank

`finance.usbank_csb123_search.search` · `GET /search` · passed 3/3 live tests, ~2474 ms

Search all news and pages on the official website of Central State Bank (Clayton, IL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"memorial"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_csb123_search.search",
  "inputs": {
    "search": "memorial",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.csb123.com.


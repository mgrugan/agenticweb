# First State Bank

The official website of First State Bank (Irvington, KY): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://firststatebankky.com
- **API:** https://firststatebankky.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from First State Bank

`finance.usbank_firststateban_news.search` · `GET /posts` · passed 3/3 live tests, ~1917 ms

Latest news, announcements and notices published on the official website of First State Bank (Irvington, KY), newest first. Add search words to narrow them down.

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

### Find pages on the official website of First State Bank

`finance.usbank_firststateban_pages.search` · `GET /pages` · passed 3/3 live tests, ~2615 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of First State Bank (Irvington, KY).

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

### Search everything on the official website of First State Bank

`finance.usbank_firststateban_search.search` · `GET /search` · passed 3/3 live tests, ~4857 ms

Search all news and pages on the official website of First State Bank (Irvington, KY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"retirement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_firststateban_search.search",
  "inputs": {
    "search": "retirement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://firststatebankky.com.


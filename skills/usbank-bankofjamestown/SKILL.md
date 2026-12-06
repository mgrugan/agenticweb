# Bank of Jamestown

The official website of Bank of Jamestown (Jamestown, KY): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://bankofjamestown.com
- **API:** https://bankofjamestown.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bank of Jamestown

`finance.usbank_bankofjamesto_news.search` · `GET /posts` · passed 3/3 live tests, ~1813 ms

Latest news, announcements and notices published on the official website of Bank of Jamestown (Jamestown, KY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankofjamesto_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bank of Jamestown

`finance.usbank_bankofjamesto_pages.search` · `GET /pages` · passed 3/3 live tests, ~4211 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bank of Jamestown (Jamestown, KY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankofjamesto_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bank of Jamestown

`finance.usbank_bankofjamesto_search.search` · `GET /search` · passed 3/3 live tests, ~1307 ms

Search all news and pages on the official website of Bank of Jamestown (Jamestown, KY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_bankofjamesto_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bankofjamestown.com.


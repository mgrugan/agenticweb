# Bank of Bozeman

The official website of Bank of Bozeman (Bozeman, MT): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://bankofbozeman.com
- **API:** https://bankofbozeman.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bank of Bozeman

`finance.usbank_bankofbozeman_news.search` · `GET /posts` · passed 3/3 live tests, ~3386 ms

Latest news, announcements and notices published on the official website of Bank of Bozeman (Bozeman, MT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankofbozeman_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bank of Bozeman

`finance.usbank_bankofbozeman_pages.search` · `GET /pages` · passed 3/3 live tests, ~1697 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bank of Bozeman (Bozeman, MT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bankofbozeman_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bank of Bozeman

`finance.usbank_bankofbozeman_search.search` · `GET /search` · passed 3/3 live tests, ~1945 ms

Search all news and pages on the official website of Bank of Bozeman (Bozeman, MT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"reception"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_bankofbozeman_search.search",
  "inputs": {
    "search": "reception",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bankofbozeman.com.


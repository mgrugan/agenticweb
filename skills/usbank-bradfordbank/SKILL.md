# The Bradford National Bank of Greenville

The official website of The Bradford National Bank of Greenville (Greenville, IL): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.bradfordbank.com
- **API:** https://www.bradfordbank.com/wp-json/wp/v2
- **robots.txt:** 22 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Bradford National Bank of Greenville

`finance.usbank_bradfordbank_news.search` · `GET /posts` · passed 3/3 live tests, ~2433 ms

Latest news, announcements and notices published on the official website of The Bradford National Bank of Greenville (Greenville, IL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bradfordbank_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Bradford National Bank of Greenville

`finance.usbank_bradfordbank_pages.search` · `GET /pages` · passed 3/3 live tests, ~1701 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Bradford National Bank of Greenville (Greenville, IL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_bradfordbank_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Bradford National Bank of Gr…

`finance.usbank_bradfordbank_search.search` · `GET /search` · passed 3/3 live tests, ~2330 ms

Search all news and pages on the official website of The Bradford National Bank of Greenville (Greenville, IL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"transformational"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_bradfordbank_search.search",
  "inputs": {
    "search": "transformational",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bradfordbank.com.


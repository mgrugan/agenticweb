# The Exchange Bank of Alabama

The official website of The Exchange Bank of Alabama (Altoona, AL): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://exba.com
- **API:** https://exba.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Exchange Bank of Alabama

`finance.usbank_exba_news.search` · `GET /posts` · passed 3/3 live tests, ~2555 ms

Latest news, announcements and notices published on the official website of The Exchange Bank of Alabama (Altoona, AL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_exba_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Exchange Bank of Alabama

`finance.usbank_exba_pages.search` · `GET /pages` · passed 3/3 live tests, ~4774 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Exchange Bank of Alabama (Altoona, AL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_exba_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Exchange Bank of Alabama

`finance.usbank_exba_search.search` · `GET /search` · passed 3/3 live tests, ~5558 ms

Search all news and pages on the official website of The Exchange Bank of Alabama (Altoona, AL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"friday"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_exba_search.search",
  "inputs": {
    "search": "friday",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://exba.com.
Publishes llms.txt.


# Eastern Savings Bank, FSB

The official website of Eastern Savings Bank, FSB (Hunt Valley, MD): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.easternsavingsbank.com
- **API:** https://www.easternsavingsbank.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Eastern Savings Bank, FSB

`finance.usbank_easternsaving_news.search` · `GET /posts` · passed 3/3 live tests, ~1879 ms

Latest news, announcements and notices published on the official website of Eastern Savings Bank, FSB (Hunt Valley, MD), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_easternsaving_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Eastern Savings Bank, FSB

`finance.usbank_easternsaving_pages.search` · `GET /pages` · passed 3/3 live tests, ~2437 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Eastern Savings Bank, FSB (Hunt Valley, MD).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_easternsaving_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Eastern Savings Bank, FSB

`finance.usbank_easternsaving_search.search` · `GET /search` · passed 3/3 live tests, ~1082 ms

Search all news and pages on the official website of Eastern Savings Bank, FSB (Hunt Valley, MD) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"authentication"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_easternsaving_search.search",
  "inputs": {
    "search": "authentication",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.easternsavingsbank.com.


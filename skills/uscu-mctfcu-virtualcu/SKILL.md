# Mercer County W Va Teachers Credit Union

The official website of Mercer County W Va Teachers Credit Union (Bluefield, WV): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://mctfcu.virtualcu.net
- **API:** https://mctfcu.virtualcu.net/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mercer County W Va Teachers Credit Union

`finance.uscu_mctfcu_virtualc_news.search` · `GET /posts` · passed 3/3 live tests, ~630 ms

Latest news, announcements and notices published on the official website of Mercer County W Va Teachers Credit Union (Bluefield, WV), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_mctfcu_virtualc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mercer County W Va Teachers Credit Union

`finance.uscu_mctfcu_virtualc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1484 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mercer County W Va Teachers Credit Union (Bluefield, WV).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_mctfcu_virtualc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mercer County W Va Teachers Cred…

`finance.uscu_mctfcu_virtualc_search.search` · `GET /search` · passed 3/3 live tests, ~838 ms

Search all news and pages on the official website of Mercer County W Va Teachers Credit Union (Bluefield, WV) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"membership"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_mctfcu_virtualc_search.search",
  "inputs": {
    "search": "membership",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mctfcu.virtualcu.net.


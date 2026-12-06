# Anne Arundel County Food Bank Inc.

The official website of Anne Arundel County Food Bank Inc.: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.aafoodbank.org
- **API:** https://www.aafoodbank.org/wp-json/wp/v2
- **robots.txt:** 9 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Anne Arundel County Food Bank Inc

`social.usnonprofit_aafoodba_news.search` · `GET /posts` · passed 3/3 live tests, ~3685 ms

Latest news, announcements and notices published on the official website of Anne Arundel County Food Bank Inc., newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aafoodba_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Anne Arundel County Food Bank Inc

`social.usnonprofit_aafoodba_pages.search` · `GET /pages` · passed 3/3 live tests, ~4621 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Anne Arundel County Food Bank Inc..

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aafoodba_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Anne Arundel County Food Bank Inc

`social.usnonprofit_aafoodba_search.search` · `GET /search` · passed 3/3 live tests, ~3545 ms

Search all news and pages on the official website of Anne Arundel County Food Bank Inc. and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"feeding"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aafoodba_search.search",
  "inputs": {
    "search": "feeding",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aafoodbank.org.


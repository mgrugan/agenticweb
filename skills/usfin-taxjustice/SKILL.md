# Tax Justice Network

The official website of Tax Justice Network: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.taxjustice.net
- **API:** https://www.taxjustice.net/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Tax Justice Network

`finance.usfin_taxjustice_news.search` · `GET /posts` · passed 3/3 live tests, ~1249 ms

Latest news, announcements and notices published on the official website of Tax Justice Network, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_taxjustice_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Tax Justice Network

`finance.usfin_taxjustice_pages.search` · `GET /pages` · passed 3/3 live tests, ~804 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Tax Justice Network.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_taxjustice_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Tax Justice Network

`finance.usfin_taxjustice_search.search` · `GET /search` · passed 3/3 live tests, ~1384 ms

Search all news and pages on the official website of Tax Justice Network and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"recordings"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_taxjustice_search.search",
  "inputs": {
    "search": "recordings",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.taxjustice.net.


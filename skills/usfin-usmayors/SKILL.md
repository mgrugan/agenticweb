# U.S. Conference of Mayors

The official website of U.S. Conference of Mayors: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.usmayors.org
- **API:** https://www.usmayors.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from U.S. Conference of Mayors

`finance.usfin_usmayors_news.search` · `GET /posts` · passed 3/3 live tests, ~532 ms

Latest news, announcements and notices published on the official website of U.S. Conference of Mayors, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_usmayors_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of U.S. Conference of Mayors

`finance.usfin_usmayors_pages.search` · `GET /pages` · passed 3/3 live tests, ~273 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of U.S. Conference of Mayors.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_usmayors_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of U.S. Conference of Mayors

`finance.usfin_usmayors_search.search` · `GET /search` · passed 3/3 live tests, ~489 ms

Search all news and pages on the official website of U.S. Conference of Mayors and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"congratulates"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_usmayors_search.search",
  "inputs": {
    "search": "congratulates",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.usmayors.org.


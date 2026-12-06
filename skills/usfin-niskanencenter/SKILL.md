# Niskanen Center

The official website of Niskanen Center: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.niskanencenter.org
- **API:** https://www.niskanencenter.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Niskanen Center

`finance.usfin_niskanencenter_news.search` · `GET /posts` · passed 3/3 live tests, ~1989 ms

Latest news, announcements and notices published on the official website of Niskanen Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_niskanencenter_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Niskanen Center

`finance.usfin_niskanencenter_pages.search` · `GET /pages` · passed 3/3 live tests, ~5691 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Niskanen Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_niskanencenter_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Niskanen Center

`finance.usfin_niskanencenter_search.search` · `GET /search` · passed 3/3 live tests, ~863 ms

Search all news and pages on the official website of Niskanen Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"supporting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_niskanencenter_search.search",
  "inputs": {
    "search": "supporting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.niskanencenter.org.
Publishes llms.txt.


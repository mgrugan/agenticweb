# Grand Traverse Regional Land Conservancy

The official website of Grand Traverse Regional Land Conservancy: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.gtrlc.org
- **API:** https://www.gtrlc.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Grand Traverse Regional Land Conservancy

`social.usnonprofit_gtrlc_news.search` · `GET /posts` · passed 3/3 live tests, ~2588 ms

Latest news, announcements and notices published on the official website of Grand Traverse Regional Land Conservancy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gtrlc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Grand Traverse Regional Land Conservancy

`social.usnonprofit_gtrlc_pages.search` · `GET /pages` · passed 3/3 live tests, ~2657 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Grand Traverse Regional Land Conservancy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gtrlc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Grand Traverse Regional Land Con…

`social.usnonprofit_gtrlc_search.search` · `GET /search` · passed 3/3 live tests, ~2028 ms

Search all news and pages on the official website of Grand Traverse Regional Land Conservancy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"historic"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_gtrlc_search.search",
  "inputs": {
    "search": "historic",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.gtrlc.org.


# United States Electronic Thesis and Dissertation Association

The official website of United States Electronic Thesis and Dissertation Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.usetda.org
- **API:** https://www.usetda.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from United States Electronic Thesis and Disser…

`social.usnonprofit_usetda_news.search` · `GET /posts` · passed 3/3 live tests, ~1791 ms

Latest news, announcements and notices published on the official website of United States Electronic Thesis and Dissertation Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_usetda_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of United States Electronic Thesis and Dis…

`social.usnonprofit_usetda_pages.search` · `GET /pages` · passed 3/3 live tests, ~2436 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of United States Electronic Thesis and Dissertation Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_usetda_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of United States Electronic Thesis …

`social.usnonprofit_usetda_search.search` · `GET /search` · passed 3/3 live tests, ~1094 ms

Search all news and pages on the official website of United States Electronic Thesis and Dissertation Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"engagement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_usetda_search.search",
  "inputs": {
    "search": "engagement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.usetda.org.


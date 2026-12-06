# Hearth, Patio & Barbecue Association

The official website of Hearth, Patio & Barbecue Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://hpba.org
- **API:** https://hpba.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Hearth, Patio & Barbecue Association

`social.usnonprofit_hpba_news.search` · `GET /posts` · passed 3/3 live tests, ~2150 ms

Latest news, announcements and notices published on the official website of Hearth, Patio & Barbecue Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_hpba_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Hearth, Patio & Barbecue Association

`social.usnonprofit_hpba_pages.search` · `GET /pages` · passed 3/3 live tests, ~1457 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Hearth, Patio & Barbecue Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_hpba_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Hearth, Patio & Barbecue Associa…

`social.usnonprofit_hpba_search.search` · `GET /search` · passed 3/3 live tests, ~2962 ms

Search all news and pages on the official website of Hearth, Patio & Barbecue Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"elections"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_hpba_search.search",
  "inputs": {
    "search": "elections",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://hpba.org.


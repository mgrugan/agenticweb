# Seedco

The official website of Seedco: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://seedco.org
- **API:** https://seedco.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Seedco

`social.usnonprofit_seedco_news.search` · `GET /posts` · passed 3/3 live tests, ~1019 ms

Latest news, announcements and notices published on the official website of Seedco, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_seedco_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Seedco

`social.usnonprofit_seedco_pages.search` · `GET /pages` · passed 3/3 live tests, ~260 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Seedco.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_seedco_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Seedco

`social.usnonprofit_seedco_search.search` · `GET /search` · passed 3/3 live tests, ~1419 ms

Search all news and pages on the official website of Seedco and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"enrollment"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_seedco_search.search",
  "inputs": {
    "search": "enrollment",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://seedco.org.


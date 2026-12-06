# Distance Education and Training Council

The official website of Distance Education and Training Council: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.deac.org
- **API:** https://www.deac.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Distance Education and Training Council

`social.usnonprofit_deac_news.search` · `GET /posts` · passed 3/3 live tests, ~2471 ms

Latest news, announcements and notices published on the official website of Distance Education and Training Council, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_deac_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Distance Education and Training Council

`social.usnonprofit_deac_pages.search` · `GET /pages` · passed 3/3 live tests, ~2258 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Distance Education and Training Council.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_deac_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Distance Education and Training …

`social.usnonprofit_deac_search.search` · `GET /search` · passed 3/3 live tests, ~2345 ms

Search all news and pages on the official website of Distance Education and Training Council and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"accreditation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_deac_search.search",
  "inputs": {
    "search": "accreditation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.deac.org.
Publishes llms.txt.


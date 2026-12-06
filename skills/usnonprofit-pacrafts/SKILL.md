# Pennsylvania Guild of Craftsmen

The official website of Pennsylvania Guild of Craftsmen: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.pacrafts.org
- **API:** https://www.pacrafts.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 90s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pennsylvania Guild of Craftsmen

`social.usnonprofit_pacrafts_news.search` · `GET /posts` · passed 3/3 live tests, ~3005 ms

Latest news, announcements and notices published on the official website of Pennsylvania Guild of Craftsmen, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pacrafts_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pennsylvania Guild of Craftsmen

`social.usnonprofit_pacrafts_pages.search` · `GET /pages` · passed 3/3 live tests, ~2900 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pennsylvania Guild of Craftsmen.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pacrafts_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pennsylvania Guild of Craftsmen

`social.usnonprofit_pacrafts_search.search` · `GET /search` · passed 3/3 live tests, ~3090 ms

Search all news and pages on the official website of Pennsylvania Guild of Craftsmen and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"haverford"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_pacrafts_search.search",
  "inputs": {
    "search": "haverford",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.pacrafts.org.


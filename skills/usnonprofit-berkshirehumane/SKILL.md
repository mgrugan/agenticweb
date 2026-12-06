# Berkshire Humane Society

The official website of Berkshire Humane Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://berkshirehumane.org
- **API:** https://berkshirehumane.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Berkshire Humane Society

`social.usnonprofit_berkshir_news.search` · `GET /posts` · passed 3/3 live tests, ~1471 ms

Latest news, announcements and notices published on the official website of Berkshire Humane Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_berkshir_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Berkshire Humane Society

`social.usnonprofit_berkshir_pages.search` · `GET /pages` · passed 3/3 live tests, ~1312 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Berkshire Humane Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_berkshir_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Berkshire Humane Society

`social.usnonprofit_berkshir_search.search` · `GET /search` · passed 3/3 live tests, ~1274 ms

Search all news and pages on the official website of Berkshire Humane Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"giveaway"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_berkshir_search.search",
  "inputs": {
    "search": "giveaway",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://berkshirehumane.org.


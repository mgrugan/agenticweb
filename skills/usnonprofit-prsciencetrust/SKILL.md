# Puerto Rico Science, Technology and Research Trust

The official website of Puerto Rico Science, Technology and Research Trust: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://prsciencetrust.org
- **API:** https://prsciencetrust.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Puerto Rico Science, Technology and Resear…

`social.usnonprofit_prscienc_news.search` · `GET /posts` · passed 3/3 live tests, ~1519 ms

Latest news, announcements and notices published on the official website of Puerto Rico Science, Technology and Research Trust, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_prscienc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Puerto Rico Science, Technology and Res…

`social.usnonprofit_prscienc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1216 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Puerto Rico Science, Technology and Research Trust.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_prscienc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Puerto Rico Science, Technology …

`social.usnonprofit_prscienc_search.search` · `GET /search` · passed 3/3 live tests, ~1901 ms

Search all news and pages on the official website of Puerto Rico Science, Technology and Research Trust and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"reconocida"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_prscienc_search.search",
  "inputs": {
    "search": "reconocida",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://prsciencetrust.org.


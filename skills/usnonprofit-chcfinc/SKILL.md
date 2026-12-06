# The Committee for Hispanic Children and Families

The official website of The Committee for Hispanic Children and Families: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.chcfinc.org
- **API:** https://www.chcfinc.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Committee for Hispanic Children and Fa…

`social.usnonprofit_chcfinc_news.search` · `GET /posts` · passed 3/3 live tests, ~1766 ms

Latest news, announcements and notices published on the official website of The Committee for Hispanic Children and Families, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_chcfinc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Committee for Hispanic Children and…

`social.usnonprofit_chcfinc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1484 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Committee for Hispanic Children and Families.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_chcfinc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Committee for Hispanic Child…

`social.usnonprofit_chcfinc_search.search` · `GET /search` · passed 3/3 live tests, ~1211 ms

Search all news and pages on the official website of The Committee for Hispanic Children and Families and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"investment"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_chcfinc_search.search",
  "inputs": {
    "search": "investment",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.chcfinc.org.


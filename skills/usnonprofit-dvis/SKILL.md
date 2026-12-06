# Domestic Violence Intervention Services, Inc. (DVIS)

The official website of Domestic Violence Intervention Services, Inc. (DVIS): latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.dvis.org
- **API:** https://www.dvis.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Domestic Violence Intervention Services, I…

`social.usnonprofit_dvis_news.search` · `GET /posts` · passed 3/3 live tests, ~2067 ms

Latest news, announcements and notices published on the official website of Domestic Violence Intervention Services, Inc. (DVIS), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_dvis_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Domestic Violence Intervention Services…

`social.usnonprofit_dvis_pages.search` · `GET /pages` · passed 3/3 live tests, ~1194 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Domestic Violence Intervention Services, Inc. (DVIS).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_dvis_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Domestic Violence Intervention S…

`social.usnonprofit_dvis_search.search` · `GET /search` · passed 3/3 live tests, ~1031 ms

Search all news and pages on the official website of Domestic Violence Intervention Services, Inc. (DVIS) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"brunch"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_dvis_search.search",
  "inputs": {
    "search": "brunch",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.dvis.org.


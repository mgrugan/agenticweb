# Metropolitan Council on Jewish Poverty

The official website of Metropolitan Council on Jewish Poverty: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.metcouncil.org
- **API:** https://www.metcouncil.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Metropolitan Council on Jewish Poverty

`social.usnonprofit_metcounc_news.search` · `GET /posts` · passed 3/3 live tests, ~1655 ms

Latest news, announcements and notices published on the official website of Metropolitan Council on Jewish Poverty, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_metcounc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Metropolitan Council on Jewish Poverty

`social.usnonprofit_metcounc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1405 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Metropolitan Council on Jewish Poverty.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_metcounc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Metropolitan Council on Jewish P…

`social.usnonprofit_metcounc_search.search` · `GET /search` · passed 3/3 live tests, ~1169 ms

Search all news and pages on the official website of Metropolitan Council on Jewish Poverty and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"bipartisan"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_metcounc_search.search",
  "inputs": {
    "search": "bipartisan",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.metcouncil.org.


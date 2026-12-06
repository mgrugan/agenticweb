# National Network to End Domestic Violence

The official website of National Network to End Domestic Violence: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.nnedv.org
- **API:** https://www.nnedv.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Network to End Domestic Violence

`social.usnonprofit_nnedv_news.search` · `GET /posts` · passed 3/3 live tests, ~1031 ms

Latest news, announcements and notices published on the official website of National Network to End Domestic Violence, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nnedv_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Network to End Domestic Violence

`social.usnonprofit_nnedv_pages.search` · `GET /pages` · passed 3/3 live tests, ~1561 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Network to End Domestic Violence.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nnedv_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Network to End Domestic…

`social.usnonprofit_nnedv_search.search` · `GET /search` · passed 3/3 live tests, ~1404 ms

Search all news and pages on the official website of National Network to End Domestic Violence and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"technology"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nnedv_search.search",
  "inputs": {
    "search": "technology",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.nnedv.org.


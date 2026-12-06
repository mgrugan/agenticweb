# Partnership Against Domestic Violence

The official website of Partnership Against Domestic Violence: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.padv.org
- **API:** https://www.padv.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Partnership Against Domestic Violence

`social.usnonprofit_padv_news.search` · `GET /posts` · passed 3/3 live tests, ~796 ms

Latest news, announcements and notices published on the official website of Partnership Against Domestic Violence, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_padv_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Partnership Against Domestic Violence

`social.usnonprofit_padv_pages.search` · `GET /pages` · passed 3/3 live tests, ~813 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Partnership Against Domestic Violence.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_padv_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Partnership Against Domestic Vio…

`social.usnonprofit_padv_search.search` · `GET /search` · passed 3/3 live tests, ~1417 ms

Search all news and pages on the official website of Partnership Against Domestic Violence and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"violence"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_padv_search.search",
  "inputs": {
    "search": "violence",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.padv.org.


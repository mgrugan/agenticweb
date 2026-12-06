# Institute for Justice & Democracy in Haiti

The official website of Institute for Justice & Democracy in Haiti: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ijdh.org
- **API:** https://www.ijdh.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Institute for Justice & Democracy in Haiti

`social.usnonprofit_ijdh_news.search` · `GET /posts` · passed 3/3 live tests, ~1122 ms

Latest news, announcements and notices published on the official website of Institute for Justice & Democracy in Haiti, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ijdh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Institute for Justice & Democracy in Haiti

`social.usnonprofit_ijdh_pages.search` · `GET /pages` · passed 3/3 live tests, ~1151 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Institute for Justice & Democracy in Haiti.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ijdh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Institute for Justice & Democrac…

`social.usnonprofit_ijdh_search.search` · `GET /search` · passed 3/3 live tests, ~1210 ms

Search all news and pages on the official website of Institute for Justice & Democracy in Haiti and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"immigrants"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ijdh_search.search",
  "inputs": {
    "search": "immigrants",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ijdh.org.


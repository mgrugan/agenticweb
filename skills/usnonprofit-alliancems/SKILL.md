# Mississippi Alliance of Nonprofits and Philanthropy

The official website of Mississippi Alliance of Nonprofits and Philanthropy: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://alliancems.org
- **API:** https://alliancems.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mississippi Alliance of Nonprofits and Phi…

`social.usnonprofit_alliance_news.search` · `GET /posts` · passed 3/3 live tests, ~755 ms

Latest news, announcements and notices published on the official website of Mississippi Alliance of Nonprofits and Philanthropy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_alliance_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mississippi Alliance of Nonprofits and …

`social.usnonprofit_alliance_pages.search` · `GET /pages` · passed 3/3 live tests, ~1315 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mississippi Alliance of Nonprofits and Philanthropy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_alliance_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mississippi Alliance of Nonprofi…

`social.usnonprofit_alliance_search.search` · `GET /search` · passed 3/3 live tests, ~187 ms

Search all news and pages on the official website of Mississippi Alliance of Nonprofits and Philanthropy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"volunteers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_alliance_search.search",
  "inputs": {
    "search": "volunteers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://alliancems.org.


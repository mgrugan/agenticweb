# Community Involved in Sustaining Agriculture

The official website of Community Involved in Sustaining Agriculture: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.buylocalfood.org
- **API:** https://www.buylocalfood.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Community Involved in Sustaining Agriculture

`social.usnonprofit_buylocal_news.search` · `GET /posts` · passed 3/3 live tests, ~2116 ms

Latest news, announcements and notices published on the official website of Community Involved in Sustaining Agriculture, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_buylocal_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Community Involved in Sustaining Agricu…

`social.usnonprofit_buylocal_pages.search` · `GET /pages` · passed 3/3 live tests, ~2064 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Community Involved in Sustaining Agriculture.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_buylocal_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Community Involved in Sustaining…

`social.usnonprofit_buylocal_search.search` · `GET /search` · passed 3/3 live tests, ~2059 ms

Search all news and pages on the official website of Community Involved in Sustaining Agriculture and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"christmas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_buylocal_search.search",
  "inputs": {
    "search": "christmas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.buylocalfood.org.
Publishes llms.txt.


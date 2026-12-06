# Cook Inlet Keeper

The official website of Cook Inlet Keeper: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.inletkeeper.org
- **API:** https://www.inletkeeper.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cook Inlet Keeper

`social.usnonprofit_inletkee_news.search` · `GET /posts` · passed 3/3 live tests, ~1230 ms

Latest news, announcements and notices published on the official website of Cook Inlet Keeper, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_inletkee_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cook Inlet Keeper

`social.usnonprofit_inletkee_pages.search` · `GET /pages` · passed 3/3 live tests, ~2217 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cook Inlet Keeper.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_inletkee_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cook Inlet Keeper

`social.usnonprofit_inletkee_search.search` · `GET /search` · passed 3/3 live tests, ~1629 ms

Search all news and pages on the official website of Cook Inlet Keeper and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"beautiful"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_inletkee_search.search",
  "inputs": {
    "search": "beautiful",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.inletkeeper.org.


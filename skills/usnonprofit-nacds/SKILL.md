# National Association of Chain Drug Stores

The official website of National Association of Chain Drug Stores: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://nacds.org
- **API:** https://nacds.org/wp-json/wp/v2
- **robots.txt:** 68 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Association of Chain Drug Stores

`social.usnonprofit_nacds_news.search` · `GET /posts` · passed 3/3 live tests, ~1073 ms

Latest news, announcements and notices published on the official website of National Association of Chain Drug Stores, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nacds_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Association of Chain Drug Stores

`social.usnonprofit_nacds_pages.search` · `GET /pages` · passed 3/3 live tests, ~1170 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Association of Chain Drug Stores.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nacds_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Association of Chain Dr…

`social.usnonprofit_nacds_search.search` · `GET /search` · passed 3/3 live tests, ~1144 ms

Search all news and pages on the official website of National Association of Chain Drug Stores and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"enforceable"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nacds_search.search",
  "inputs": {
    "search": "enforceable",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nacds.org.


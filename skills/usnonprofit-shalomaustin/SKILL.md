# Shalom Austin

The official website of Shalom Austin: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.shalomaustin.org
- **API:** https://www.shalomaustin.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Shalom Austin

`social.usnonprofit_shalomau_news.search` · `GET /posts` · passed 3/3 live tests, ~1432 ms

Latest news, announcements and notices published on the official website of Shalom Austin, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_shalomau_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Shalom Austin

`social.usnonprofit_shalomau_pages.search` · `GET /pages` · passed 3/3 live tests, ~1449 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Shalom Austin.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_shalomau_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Shalom Austin

`social.usnonprofit_shalomau_search.search` · `GET /search` · passed 3/3 live tests, ~1522 ms

Search all news and pages on the official website of Shalom Austin and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"rebuilding"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_shalomau_search.search",
  "inputs": {
    "search": "rebuilding",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.shalomaustin.org.


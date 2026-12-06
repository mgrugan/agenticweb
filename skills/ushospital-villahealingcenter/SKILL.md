# Villa Healing Center

The official website of Villa Healing Center: latest news and announcements, information pages and site-wide search.

- **Category:** health
- **Website:** https://villahealingcenter.com
- **API:** https://villahealingcenter.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Villa Healing Center

`health.ushospital_villaheal_news.search` · `GET /posts` · passed 3/3 live tests, ~867 ms

Latest news, announcements and notices published on the official website of Villa Healing Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_villaheal_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Villa Healing Center

`health.ushospital_villaheal_pages.search` · `GET /pages` · passed 3/3 live tests, ~249 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Villa Healing Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_villaheal_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Villa Healing Center

`health.ushospital_villaheal_search.search` · `GET /search` · passed 3/3 live tests, ~686 ms

Search all news and pages on the official website of Villa Healing Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"absence"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "health.ushospital_villaheal_search.search",
  "inputs": {
    "search": "absence",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://villahealingcenter.com.
Publishes llms.txt.


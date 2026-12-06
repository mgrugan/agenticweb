# Psychiatric Institute of Washington

The official website of Psychiatric Institute of Washington: latest news and announcements, information pages and site-wide search.

- **Category:** health
- **Website:** https://www.psychinstitute.com
- **API:** https://www.psychinstitute.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Psychiatric Institute of Washington

`health.ushospital_psychinst_news.search` · `GET /posts` · passed 3/3 live tests, ~1921 ms

Latest news, announcements and notices published on the official website of Psychiatric Institute of Washington, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_psychinst_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Psychiatric Institute of Washington

`health.ushospital_psychinst_pages.search` · `GET /pages` · passed 3/3 live tests, ~1045 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Psychiatric Institute of Washington.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "health.ushospital_psychinst_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Psychiatric Institute of Washington

`health.ushospital_psychinst_search.search` · `GET /search` · passed 3/3 live tests, ~1726 ms

Search all news and pages on the official website of Psychiatric Institute of Washington and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"officers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "health.ushospital_psychinst_search.search",
  "inputs": {
    "search": "officers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.psychinstitute.com.
Publishes llms.txt.


# Fort Monroe

The official website of Fort Monroe: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://fortmonroe.org
- **API:** https://fortmonroe.org/wp-json/wp/v2
- **robots.txt:** 18 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fort Monroe

`government.uscity_fortmonroe_news.search` · `GET /posts` · passed 3/3 live tests, ~3099 ms

Latest news, announcements and notices published on the official website of Fort Monroe, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_fortmonroe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fort Monroe

`government.uscity_fortmonroe_pages.search` · `GET /pages` · passed 3/3 live tests, ~3939 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fort Monroe.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_fortmonroe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fort Monroe

`government.uscity_fortmonroe_search.search` · `GET /search` · passed 3/3 live tests, ~3508 ms

Search all news and pages on the official website of Fort Monroe and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"preserving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_fortmonroe_search.search",
  "inputs": {
    "search": "preserving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fortmonroe.org.
Publishes llms.txt.


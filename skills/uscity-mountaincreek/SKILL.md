# Mountain Creek

The official website of Mountain Creek: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://mountaincreek.com
- **API:** https://mountaincreek.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Mountain Creek

`government.uscity_mountaincreek_news.search` · `GET /posts` · passed 3/3 live tests, ~1648 ms

Latest news, announcements and notices published on the official website of Mountain Creek, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_mountaincreek_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Mountain Creek

`government.uscity_mountaincreek_pages.search` · `GET /pages` · passed 3/3 live tests, ~1768 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Mountain Creek.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_mountaincreek_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Mountain Creek

`government.uscity_mountaincreek_search.search` · `GET /search` · passed 3/3 live tests, ~1730 ms

Search all news and pages on the official website of Mountain Creek and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"party"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_mountaincreek_search.search",
  "inputs": {
    "search": "party",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mountaincreek.com.


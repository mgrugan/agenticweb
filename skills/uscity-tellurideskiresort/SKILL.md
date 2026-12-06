# Telluride Ski Resort

The official website of Telluride Ski Resort: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://tellurideskiresort.com
- **API:** https://tellurideskiresort.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Telluride Ski Resort

`government.uscity_tellurideskir_news.search` · `GET /posts` · passed 3/3 live tests, ~1152 ms

Latest news, announcements and notices published on the official website of Telluride Ski Resort, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_tellurideskir_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Telluride Ski Resort

`government.uscity_tellurideskir_pages.search` · `GET /pages` · passed 3/3 live tests, ~1124 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Telluride Ski Resort.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_tellurideskir_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Telluride Ski Resort

`government.uscity_tellurideskir_search.search` · `GET /search` · passed 3/3 live tests, ~1092 ms

Search all news and pages on the official website of Telluride Ski Resort and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"telluride"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_tellurideskir_search.search",
  "inputs": {
    "search": "telluride",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://tellurideskiresort.com.


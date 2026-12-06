# Conemaugh Township

The official website of Conemaugh Township: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.contwpsupers.us
- **API:** https://www.contwpsupers.us/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Conemaugh Township

`government.uscity_contwpsupers_news.search` · `GET /posts` · passed 3/3 live tests, ~1850 ms

Latest news, announcements and notices published on the official website of Conemaugh Township, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_contwpsupers_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Conemaugh Township

`government.uscity_contwpsupers_pages.search` · `GET /pages` · passed 3/3 live tests, ~2361 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Conemaugh Township.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_contwpsupers_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Conemaugh Township

`government.uscity_contwpsupers_search.search` · `GET /search` · passed 3/3 live tests, ~2389 ms

Search all news and pages on the official website of Conemaugh Township and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"meetings"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_contwpsupers_search.search",
  "inputs": {
    "search": "meetings",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.contwpsupers.us.


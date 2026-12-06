# Birch Run

The official website of Birch Run: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://villageofbirchrun.com
- **API:** https://villageofbirchrun.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Birch Run

`government.uscity_villageofbirc_news.search` · `GET /posts` · passed 3/3 live tests, ~2098 ms

Latest news, announcements and notices published on the official website of Birch Run, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_villageofbirc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Birch Run

`government.uscity_villageofbirc_pages.search` · `GET /pages` · passed 3/3 live tests, ~3138 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Birch Run.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_villageofbirc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Birch Run

`government.uscity_villageofbirc_search.search` · `GET /search` · passed 3/3 live tests, ~3109 ms

Search all news and pages on the official website of Birch Run and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"directory"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_villageofbirc_search.search",
  "inputs": {
    "search": "directory",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://villageofbirchrun.com.


# Armour

The official website of Armour: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.armoursd.com
- **API:** https://www.armoursd.com/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Armour

`government.uscity_armoursd_news.search` · `GET /posts` · passed 3/3 live tests, ~1001 ms

Latest news, announcements and notices published on the official website of Armour, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_armoursd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Armour

`government.uscity_armoursd_pages.search` · `GET /pages` · passed 3/3 live tests, ~1132 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Armour.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_armoursd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Armour

`government.uscity_armoursd_search.search` · `GET /search` · passed 3/3 live tests, ~1013 ms

Search all news and pages on the official website of Armour and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"holiday"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_armoursd_search.search",
  "inputs": {
    "search": "holiday",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.armoursd.com.


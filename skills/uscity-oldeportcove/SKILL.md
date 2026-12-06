# Olde Port Cove

The official website of Olde Port Cove: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://oldeportcove.com
- **API:** https://oldeportcove.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Olde Port Cove

`government.uscity_oldeportcove_news.search` · `GET /posts` · passed 3/3 live tests, ~4274 ms

Latest news, announcements and notices published on the official website of Olde Port Cove, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_oldeportcove_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Olde Port Cove

`government.uscity_oldeportcove_pages.search` · `GET /pages` · passed 3/3 live tests, ~4136 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Olde Port Cove.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_oldeportcove_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Olde Port Cove

`government.uscity_oldeportcove_search.search` · `GET /search` · passed 3/3 live tests, ~2771 ms

Search all news and pages on the official website of Olde Port Cove and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"effects"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_oldeportcove_search.search",
  "inputs": {
    "search": "effects",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://oldeportcove.com.


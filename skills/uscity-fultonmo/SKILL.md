# Fulton

The official website of Fulton: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://fultonmo.org
- **API:** https://fultonmo.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 5s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fulton

`government.uscity_fultonmo_news.search` · `GET /posts` · passed 3/3 live tests, ~4067 ms

Latest news, announcements and notices published on the official website of Fulton, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_fultonmo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fulton

`government.uscity_fultonmo_pages.search` · `GET /pages` · passed 3/3 live tests, ~2253 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fulton.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_fultonmo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fulton

`government.uscity_fultonmo_search.search` · `GET /search` · passed 3/3 live tests, ~1768 ms

Search all news and pages on the official website of Fulton and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"quarter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_fultonmo_search.search",
  "inputs": {
    "search": "quarter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fultonmo.org.


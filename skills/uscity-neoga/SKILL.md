# Neoga

The official website of Neoga: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://neoga.org
- **API:** https://neoga.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Neoga

`government.uscity_neoga_news.search` · `GET /posts` · passed 3/3 live tests, ~1546 ms

Latest news, announcements and notices published on the official website of Neoga, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_neoga_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Neoga

`government.uscity_neoga_pages.search` · `GET /pages` · passed 3/3 live tests, ~1085 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Neoga.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_neoga_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Neoga

`government.uscity_neoga_search.search` · `GET /search` · passed 3/3 live tests, ~1037 ms

Search all news and pages on the official website of Neoga and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"solicitor"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_neoga_search.search",
  "inputs": {
    "search": "solicitor",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://neoga.org.
Publishes llms.txt.


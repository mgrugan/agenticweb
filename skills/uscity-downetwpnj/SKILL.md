# Downe Township

The official website of Downe Township: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://downetwpnj.org
- **API:** https://downetwpnj.org/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Downe Township

`government.uscity_downetwpnj_news.search` · `GET /posts` · passed 3/3 live tests, ~1727 ms

Latest news, announcements and notices published on the official website of Downe Township, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_downetwpnj_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Downe Township

`government.uscity_downetwpnj_pages.search` · `GET /pages` · passed 3/3 live tests, ~1691 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Downe Township.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_downetwpnj_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Downe Township

`government.uscity_downetwpnj_search.search` · `GET /search` · passed 3/3 live tests, ~1703 ms

Search all news and pages on the official website of Downe Township and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"wednesday"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_downetwpnj_search.search",
  "inputs": {
    "search": "wednesday",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://downetwpnj.org.


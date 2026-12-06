# KTRU-LP

The official website of KTRU-LP: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://ktru.org
- **API:** https://ktru.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KTRU-LP

`media.usradio_ktru_news.search` · `GET /posts` · passed 3/3 live tests, ~1146 ms

Latest news, announcements and notices published on the official website of KTRU-LP, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_ktru_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KTRU-LP

`media.usradio_ktru_pages.search` · `GET /pages` · passed 3/3 live tests, ~1042 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KTRU-LP.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_ktru_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KTRU-LP

`media.usradio_ktru_search.search` · `GET /search` · passed 3/3 live tests, ~1072 ms

Search all news and pages on the official website of KTRU-LP and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"dresselhuis"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_ktru_search.search",
  "inputs": {
    "search": "dresselhuis",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ktru.org.


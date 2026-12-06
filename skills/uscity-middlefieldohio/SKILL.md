# Middlefield

The official website of Middlefield: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.middlefieldohio.com
- **API:** https://www.middlefieldohio.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Middlefield

`government.uscity_middlefieldoh_news.search` · `GET /posts` · passed 3/3 live tests, ~3645 ms

Latest news, announcements and notices published on the official website of Middlefield, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_middlefieldoh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Middlefield

`government.uscity_middlefieldoh_pages.search` · `GET /pages` · passed 3/3 live tests, ~3515 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Middlefield.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_middlefieldoh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Middlefield

`government.uscity_middlefieldoh_search.search` · `GET /search` · passed 3/3 live tests, ~2299 ms

Search all news and pages on the official website of Middlefield and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"blotter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_middlefieldoh_search.search",
  "inputs": {
    "search": "blotter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.middlefieldohio.com.


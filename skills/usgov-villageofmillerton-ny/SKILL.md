# Village of Millerton

The official website of Village of Millerton (Millerton, NY): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://villageofmillerton-ny.gov
- **API:** https://villageofmillerton-ny.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Village of Millerton

`government.usgov_villageofmille_news.search` · `GET /posts` · passed 3/3 live tests, ~2385 ms

Latest news, announcements and notices published on the official website of Village of Millerton (Millerton, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_villageofmille_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Village of Millerton

`government.usgov_villageofmille_pages.search` · `GET /pages` · passed 3/3 live tests, ~1925 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Village of Millerton (Millerton, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_villageofmille_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Village of Millerton

`government.usgov_villageofmille_search.search` · `GET /search` · passed 3/3 live tests, ~1999 ms

Search all news and pages on the official website of Village of Millerton (Millerton, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"millerton"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_villageofmille_search.search",
  "inputs": {
    "search": "millerton",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://villageofmillerton-ny.gov.


# Village of New Paltz

The official website of Village of New Paltz (New Paltz, NY): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.villageofnewpaltz.gov
- **API:** https://www.villageofnewpaltz.gov/wp-json/wp/v2
- **robots.txt:** 12 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Village of New Paltz

`government.usgov_villageofnewpa_news.search` · `GET /posts` · passed 3/3 live tests, ~1133 ms

Latest news, announcements and notices published on the official website of Village of New Paltz (New Paltz, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_villageofnewpa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Village of New Paltz

`government.usgov_villageofnewpa_pages.search` · `GET /pages` · passed 3/3 live tests, ~1471 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Village of New Paltz (New Paltz, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_villageofnewpa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Village of New Paltz

`government.usgov_villageofnewpa_search.search` · `GET /search` · passed 3/3 live tests, ~1765 ms

Search all news and pages on the official website of Village of New Paltz (New Paltz, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"appeals"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_villageofnewpa_search.search",
  "inputs": {
    "search": "appeals",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.villageofnewpaltz.gov.


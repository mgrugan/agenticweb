# Town of Minden, New York

The official website of Town of Minden, New York (Fort Plain, NY): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.townofmindenny.gov
- **API:** https://www.townofmindenny.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Town of Minden, New York

`government.usgov_townofmindenny_news.search` · `GET /posts` · passed 3/3 live tests, ~1730 ms

Latest news, announcements and notices published on the official website of Town of Minden, New York (Fort Plain, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_townofmindenny_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Town of Minden, New York

`government.usgov_townofmindenny_pages.search` · `GET /pages` · passed 3/3 live tests, ~2095 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Town of Minden, New York (Fort Plain, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_townofmindenny_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Town of Minden, New York

`government.usgov_townofmindenny_search.search` · `GET /search` · passed 3/3 live tests, ~1125 ms

Search all news and pages on the official website of Town of Minden, New York (Fort Plain, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"preparedness"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_townofmindenny_search.search",
  "inputs": {
    "search": "preparedness",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.townofmindenny.gov.


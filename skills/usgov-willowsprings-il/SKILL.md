# Village of Willow Springs, Illinois

The official website of Village of Willow Springs, Illinois (Willow Springs, IL): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.willowsprings-il.gov
- **API:** https://www.willowsprings-il.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Village of Willow Springs, Illinois

`government.usgov_willowsprings_news.search` · `GET /posts` · passed 3/3 live tests, ~5530 ms

Latest news, announcements and notices published on the official website of Village of Willow Springs, Illinois (Willow Springs, IL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_willowsprings_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Village of Willow Springs, Illinois

`government.usgov_willowsprings_pages.search` · `GET /pages` · passed 3/3 live tests, ~6147 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Village of Willow Springs, Illinois (Willow Springs, IL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_willowsprings_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Village of Willow Springs, Illinois

`government.usgov_willowsprings_search.search` · `GET /search` · passed 3/3 live tests, ~2046 ms

Search all news and pages on the official website of Village of Willow Springs, Illinois (Willow Springs, IL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"recycling"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_willowsprings_search.search",
  "inputs": {
    "search": "recycling",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.willowsprings-il.gov.


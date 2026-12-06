# Town of Marcellus

The official website of Town of Marcellus (Marcellus, NY): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://townofmarcellusny.gov
- **API:** https://townofmarcellusny.gov/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Town of Marcellus

`government.usgov_townofmarcellu_news.search` · `GET /posts` · passed 3/3 live tests, ~1740 ms

Latest news, announcements and notices published on the official website of Town of Marcellus (Marcellus, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_townofmarcellu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Town of Marcellus

`government.usgov_townofmarcellu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1739 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Town of Marcellus (Marcellus, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_townofmarcellu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Town of Marcellus

`government.usgov_townofmarcellu_search.search` · `GET /search` · passed 3/3 live tests, ~1028 ms

Search all news and pages on the official website of Town of Marcellus (Marcellus, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"moratorium"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_townofmarcellu_search.search",
  "inputs": {
    "search": "moratorium",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://townofmarcellusny.gov.


# City of Wood Heights

The official website of City of Wood Heights (Wood Heights, MO): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://woodheights-mo.gov
- **API:** https://woodheights-mo.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from City of Wood Heights

`government.usgov_woodheights_mo_news.search` · `GET /posts` · passed 3/3 live tests, ~1661 ms

Latest news, announcements and notices published on the official website of City of Wood Heights (Wood Heights, MO), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_woodheights_mo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of City of Wood Heights

`government.usgov_woodheights_mo_pages.search` · `GET /pages` · passed 3/3 live tests, ~863 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of City of Wood Heights (Wood Heights, MO).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_woodheights_mo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of City of Wood Heights

`government.usgov_woodheights_mo_search.search` · `GET /search` · passed 3/3 live tests, ~1871 ms

Search all news and pages on the official website of City of Wood Heights (Wood Heights, MO) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"disposal"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_woodheights_mo_search.search",
  "inputs": {
    "search": "disposal",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://woodheights-mo.gov.


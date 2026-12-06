# CryoLife

The official website of CryoLife: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.cryolife.com
- **API:** https://www.cryolife.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from CryoLife

`business.uscompany_cryolife_news.search` · `GET /posts` · passed 3/3 live tests, ~2353 ms

Latest news, announcements and notices published on the official website of CryoLife, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_cryolife_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of CryoLife

`business.uscompany_cryolife_pages.search` · `GET /pages` · passed 3/3 live tests, ~1425 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of CryoLife.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_cryolife_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of CryoLife

`business.uscompany_cryolife_search.search` · `GET /search` · passed 3/3 live tests, ~1353 ms

Search all news and pages on the official website of CryoLife and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"valvdre"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.uscompany_cryolife_search.search",
  "inputs": {
    "search": "valvdre",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cryolife.com.


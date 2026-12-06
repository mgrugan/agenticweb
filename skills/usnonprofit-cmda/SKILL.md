# Christian Medical and Dental Associations

The official website of Christian Medical and Dental Associations: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.cmda.org
- **API:** https://www.cmda.org/wp-json/wp/v2
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Christian Medical and Dental Associations

`social.usnonprofit_cmda_news.search` · `GET /posts` · passed 3/3 live tests, ~1623 ms

Latest news, announcements and notices published on the official website of Christian Medical and Dental Associations, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cmda_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Christian Medical and Dental Associations

`social.usnonprofit_cmda_pages.search` · `GET /pages` · passed 3/3 live tests, ~1048 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Christian Medical and Dental Associations.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cmda_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Christian Medical and Dental Ass…

`social.usnonprofit_cmda_search.search` · `GET /search` · passed 3/3 live tests, ~869 ms

Search all news and pages on the official website of Christian Medical and Dental Associations and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"direct"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cmda_search.search",
  "inputs": {
    "search": "direct",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cmda.org.


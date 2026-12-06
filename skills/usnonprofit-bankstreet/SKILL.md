# Bank Street College of Education

The official website of Bank Street College of Education: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.bankstreet.edu
- **API:** https://www.bankstreet.edu/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bank Street College of Education

`social.usnonprofit_bankstre_news.search` · `GET /posts` · passed 3/3 live tests, ~2498 ms

Latest news, announcements and notices published on the official website of Bank Street College of Education, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bankstre_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bank Street College of Education

`social.usnonprofit_bankstre_pages.search` · `GET /pages` · passed 3/3 live tests, ~1772 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bank Street College of Education.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_bankstre_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bank Street College of Education

`social.usnonprofit_bankstre_search.search` · `GET /search` · passed 3/3 live tests, ~1067 ms

Search all news and pages on the official website of Bank Street College of Education and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"classroom"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_bankstre_search.search",
  "inputs": {
    "search": "classroom",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bankstreet.edu.


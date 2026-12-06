# Church Divinity School of the Pacific

The official website of Church Divinity School of the Pacific: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cdsp.edu
- **API:** https://cdsp.edu/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Church Divinity School of the Pacific

`social.usnonprofit_cdsp_news.search` · `GET /posts` · passed 3/3 live tests, ~2565 ms

Latest news, announcements and notices published on the official website of Church Divinity School of the Pacific, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cdsp_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Church Divinity School of the Pacific

`social.usnonprofit_cdsp_pages.search` · `GET /pages` · passed 3/3 live tests, ~2779 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Church Divinity School of the Pacific.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cdsp_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Church Divinity School of the Pa…

`social.usnonprofit_cdsp_search.search` · `GET /search` · passed 3/3 live tests, ~993 ms

Search all news and pages on the official website of Church Divinity School of the Pacific and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"pietersen"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cdsp_search.search",
  "inputs": {
    "search": "pietersen",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cdsp.edu.


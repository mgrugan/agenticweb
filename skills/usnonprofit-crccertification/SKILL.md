# Commission on Rehabilitation Counselor Certification

The official website of Commission on Rehabilitation Counselor Certification: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://crccertification.com
- **API:** https://crccertification.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Commission on Rehabilitation Counselor Cer…

`social.usnonprofit_crccerti_news.search` · `GET /posts` · passed 3/3 live tests, ~988 ms

Latest news, announcements and notices published on the official website of Commission on Rehabilitation Counselor Certification, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_crccerti_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Commission on Rehabilitation Counselor …

`social.usnonprofit_crccerti_pages.search` · `GET /pages` · passed 3/3 live tests, ~518 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Commission on Rehabilitation Counselor Certification.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_crccerti_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Commission on Rehabilitation Cou…

`social.usnonprofit_crccerti_search.search` · `GET /search` · passed 3/3 live tests, ~875 ms

Search all news and pages on the official website of Commission on Rehabilitation Counselor Certification and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thanksgiving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_crccerti_search.search",
  "inputs": {
    "search": "thanksgiving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://crccertification.com.


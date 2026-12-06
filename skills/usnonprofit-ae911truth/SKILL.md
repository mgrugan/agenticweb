# Architects & Engineers for 9/11 Truth

The official website of Architects & Engineers for 9/11 Truth: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ae911truth.org
- **API:** https://www.ae911truth.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Architects & Engineers for 9/11 Truth

`social.usnonprofit_ae911tru_news.search` · `GET /posts` · passed 3/3 live tests, ~1073 ms

Latest news, announcements and notices published on the official website of Architects & Engineers for 9/11 Truth, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ae911tru_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Architects & Engineers for 9/11 Truth

`social.usnonprofit_ae911tru_pages.search` · `GET /pages` · passed 3/3 live tests, ~1417 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Architects & Engineers for 9/11 Truth.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ae911tru_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Architects & Engineers for 9/11 …

`social.usnonprofit_ae911tru_search.search` · `GET /search` · passed 3/3 live tests, ~954 ms

Search all news and pages on the official website of Architects & Engineers for 9/11 Truth and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"standing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ae911tru_search.search",
  "inputs": {
    "search": "standing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ae911truth.org.


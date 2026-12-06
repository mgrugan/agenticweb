# Video Electronics Standards Association

The official website of Video Electronics Standards Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.vesa.org
- **API:** https://www.vesa.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Video Electronics Standards Association

`social.usnonprofit_vesa_news.search` · `GET /posts` · passed 3/3 live tests, ~1027 ms

Latest news, announcements and notices published on the official website of Video Electronics Standards Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_vesa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Video Electronics Standards Association

`social.usnonprofit_vesa_pages.search` · `GET /pages` · passed 3/3 live tests, ~1146 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Video Electronics Standards Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_vesa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Video Electronics Standards Asso…

`social.usnonprofit_vesa_search.search` · `GET /search` · passed 3/3 live tests, ~1095 ms

Search all news and pages on the official website of Video Electronics Standards Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"professional"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_vesa_search.search",
  "inputs": {
    "search": "professional",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.vesa.org.


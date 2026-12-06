# Asian Pacific Institute on Gender-Based Violence

The official website of Asian Pacific Institute on Gender-Based Violence: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://api-gbv.org
- **API:** https://api-gbv.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Asian Pacific Institute on Gender-Based Vi…

`social.usnonprofit_api_gbv_news.search` · `GET /posts` · passed 3/3 live tests, ~578 ms

Latest news, announcements and notices published on the official website of Asian Pacific Institute on Gender-Based Violence, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_api_gbv_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Asian Pacific Institute on Gender-Based…

`social.usnonprofit_api_gbv_pages.search` · `GET /pages` · passed 3/3 live tests, ~1488 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Asian Pacific Institute on Gender-Based Violence.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_api_gbv_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Asian Pacific Institute on Gende…

`social.usnonprofit_api_gbv_search.search` · `GET /search` · passed 3/3 live tests, ~807 ms

Search all news and pages on the official website of Asian Pacific Institute on Gender-Based Violence and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"addressing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_api_gbv_search.search",
  "inputs": {
    "search": "addressing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://api-gbv.org.


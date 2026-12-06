# NGO Working Group on Women, Peace and Security

The official website of NGO Working Group on Women, Peace and Security: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.womenpeacesecurity.org
- **API:** https://www.womenpeacesecurity.org/wp-json/wp/v2
- **robots.txt:** 31 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from NGO Working Group on Women, Peace and Secu…

`social.usnonprofit_womenpea_news.search` · `GET /posts` · passed 3/3 live tests, ~1827 ms

Latest news, announcements and notices published on the official website of NGO Working Group on Women, Peace and Security, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_womenpea_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of NGO Working Group on Women, Peace and S…

`social.usnonprofit_womenpea_pages.search` · `GET /pages` · passed 3/3 live tests, ~1321 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of NGO Working Group on Women, Peace and Security.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_womenpea_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of NGO Working Group on Women, Peac…

`social.usnonprofit_womenpea_search.search` · `GET /search` · passed 3/3 live tests, ~1232 ms

Search all news and pages on the official website of NGO Working Group on Women, Peace and Security and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"security"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_womenpea_search.search",
  "inputs": {
    "search": "security",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.womenpeacesecurity.org.


# Sitka Sound Science Center

The official website of Sitka Sound Science Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.sitkascience.org
- **API:** https://www.sitkascience.org/wp-json/wp/v2
- **robots.txt:** 28 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sitka Sound Science Center

`social.usnonprofit_sitkasci_news.search` · `GET /posts` · passed 3/3 live tests, ~794 ms

Latest news, announcements and notices published on the official website of Sitka Sound Science Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sitkasci_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sitka Sound Science Center

`social.usnonprofit_sitkasci_pages.search` · `GET /pages` · passed 3/3 live tests, ~1571 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sitka Sound Science Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sitkasci_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sitka Sound Science Center

`social.usnonprofit_sitkasci_search.search` · `GET /search` · passed 3/3 live tests, ~1209 ms

Search all news and pages on the official website of Sitka Sound Science Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"encourage"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sitkasci_search.search",
  "inputs": {
    "search": "encourage",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sitkascience.org.


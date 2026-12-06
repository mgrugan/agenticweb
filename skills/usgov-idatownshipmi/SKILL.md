# Ida Township

The official website of Ida Township (Ida, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.idatownshipmi.gov
- **API:** https://www.idatownshipmi.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ida Township

`government.usgov_idatownshipmi_news.search` · `GET /posts` · passed 3/3 live tests, ~1420 ms

Latest news, announcements and notices published on the official website of Ida Township (Ida, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_idatownshipmi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ida Township

`government.usgov_idatownshipmi_pages.search` · `GET /pages` · passed 3/3 live tests, ~1720 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ida Township (Ida, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_idatownshipmi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ida Township

`government.usgov_idatownshipmi_search.search` · `GET /search` · passed 3/3 live tests, ~4572 ms

Search all news and pages on the official website of Ida Township (Ida, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"election"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_idatownshipmi_search.search",
  "inputs": {
    "search": "election",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.idatownshipmi.gov.


# Ossineke Township

The official website of Ossineke Township (Hubbard Lake, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.ossineketwpmi.gov
- **API:** https://www.ossineketwpmi.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ossineke Township

`government.usgov_ossineketwpmi_news.search` · `GET /posts` · passed 3/3 live tests, ~5602 ms

Latest news, announcements and notices published on the official website of Ossineke Township (Hubbard Lake, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_ossineketwpmi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ossineke Township

`government.usgov_ossineketwpmi_pages.search` · `GET /pages` · passed 3/3 live tests, ~894 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ossineke Township (Hubbard Lake, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_ossineketwpmi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ossineke Township

`government.usgov_ossineketwpmi_search.search` · `GET /search` · passed 3/3 live tests, ~1974 ms

Search all news and pages on the official website of Ossineke Township (Hubbard Lake, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"announcement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_ossineketwpmi_search.search",
  "inputs": {
    "search": "announcement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ossineketwpmi.gov.


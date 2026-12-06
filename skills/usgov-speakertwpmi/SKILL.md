# Speaker Township

The official website of Speaker Township (Melvin, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.speakertwpmi.gov
- **API:** https://www.speakertwpmi.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Speaker Township

`government.usgov_speakertwpmi_news.search` · `GET /posts` · passed 3/3 live tests, ~2943 ms

Latest news, announcements and notices published on the official website of Speaker Township (Melvin, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_speakertwpmi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Speaker Township

`government.usgov_speakertwpmi_pages.search` · `GET /pages` · passed 3/3 live tests, ~1840 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Speaker Township (Melvin, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_speakertwpmi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Speaker Township

`government.usgov_speakertwpmi_search.search` · `GET /search` · passed 3/3 live tests, ~1251 ms

Search all news and pages on the official website of Speaker Township (Melvin, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"wednesday"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_speakertwpmi_search.search",
  "inputs": {
    "search": "wednesday",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.speakertwpmi.gov.


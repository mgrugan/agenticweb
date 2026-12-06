# DELAWARE COUNTY E911 TRUST AUTHORITY

The official website of DELAWARE COUNTY E911 TRUST AUTHORITY (JAY, OK): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.delawareok911.gov
- **API:** https://www.delawareok911.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from DELAWARE COUNTY E911 TRUST AUTHORITY

`government.usgov_delawareok911_news.search` · `GET /posts` · passed 3/3 live tests, ~465 ms

Latest news, announcements and notices published on the official website of DELAWARE COUNTY E911 TRUST AUTHORITY (JAY, OK), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_delawareok911_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of DELAWARE COUNTY E911 TRUST AUTHO…

`government.usgov_delawareok911_search.search` · `GET /search` · passed 3/3 live tests, ~528 ms

Search all news and pages on the official website of DELAWARE COUNTY E911 TRUST AUTHORITY (JAY, OK) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_delawareok911_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.delawareok911.gov.

## Not used

- `/pages`: failed live test: empty list


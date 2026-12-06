# Japan e-Gov Law Search

Find Japanese laws and regulations by title or by words in the text.

- **Category:** government
- **Website:** https://laws.e-gov.go.jp/api/2/swagger-ui
- **API:** https://laws.e-gov.go.jp
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find laws by title

`government.jp_egov_laws_law.list` · `GET /api/2/laws` · passed 3/3 live tests, ~1239 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `law_title` | yes | string | `"個人情報"` |
| `limit` | yes | integer | `5` |

Example:

```json
{
  "action": "government.jp_egov_laws_law.list",
  "inputs": {
    "law_title": "個人情報",
    "limit": 5
  }
}
```

### Find laws containing a keyword

`government.jp_egov_laws_law.search` · `GET /api/2/keyword` · passed 3/3 live tests, ~1768 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keyword` | yes | string | `"個人情報"` |
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "government.jp_egov_laws_law.search",
  "inputs": {
    "keyword": "個人情報",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://laws.e-gov.go.jp.


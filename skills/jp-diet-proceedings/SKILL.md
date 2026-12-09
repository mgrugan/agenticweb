# Japan National Diet Proceedings

Search speeches and meetings of the Japanese parliament.

- **Category:** government
- **Website:** https://kokkai.ndl.go.jp/api.html
- **API:** https://kokkai.ndl.go.jp
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search parliamentary speeches

`government.jp_diet_proceedings_parliament.get` · `GET /api/speech` · passed 3/3 live tests, ~690 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `any` | yes | string | `"デジタル"` |
| `maximumRecords` | yes | integer | `3` |
| `recordPacking` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.jp_diet_proceedings_parliament.get",
  "inputs": {
    "any": "デジタル",
    "maximumRecords": 3,
    "recordPacking": "json"
  }
}
```

### Search meetings

`government.jp_diet_proceedings_parliament2.get` · `GET /api/meeting_list` · passed 3/3 live tests, ~728 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `any` | yes | string | `"デジタル"` |
| `maximumRecords` | yes | integer | `3` |
| `recordPacking` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.jp_diet_proceedings_parliament2.get",
  "inputs": {
    "any": "デジタル",
    "maximumRecords": 3,
    "recordPacking": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://kokkai.ndl.go.jp.


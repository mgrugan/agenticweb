# Poland e-Zamowienia Notices

Polish public procurement notices from the national e-Zamowienia platform, by notice type and publication date.

- **Category:** government
- **Website:** https://ezamowienia.gov.pl/pl/integracja/
- **API:** https://ezamowienia.gov.pl
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Procurement notices by type and date

`government.poland_ezamowienia_n_procurement.get` · `GET /mo-board/api/v1/notice` · passed 3/3 live tests, ~386 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `NoticeType` | yes | string | `"ContractNotice"` |
| `PublicationDateFrom` | yes | string | `"2024-01-02T00:00:00.000Z"` |
| `PublicationDateTo` | yes | string | `"2024-01-03T00:00:00.000Z"` |
| `PageSize` | yes | integer | `3` |
| `PageNumber` | no | integer |  |

Example:

```json
{
  "action": "government.poland_ezamowienia_n_procurement.get",
  "inputs": {
    "NoticeType": "ContractNotice",
    "PublicationDateFrom": "2024-01-02T00:00:00.000Z",
    "PublicationDateTo": "2024-01-03T00:00:00.000Z",
    "PageSize": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://ezamowienia.gov.pl.
Forms found: 5 (0 search).


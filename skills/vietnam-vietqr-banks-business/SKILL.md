# VietQR Banks and Business Lookup

Vietnamese bank directory (name, short name, BIN and SWIFT code) and company lookup by tax code.

- **Category:** business
- **Website:** https://www.vietqr.io/danh-sach-api/
- **API:** https://api.vietqr.io
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List Vietnamese banks with BIN and SWIFT codes

`business.vietnam_vietqr_banks_banks.list` · `GET /v2/banks` · passed 3/3 live tests, ~102 ms

Example:

```json
{
  "action": "business.vietnam_vietqr_banks_banks.list",
  "inputs": {}
}
```

### Company name and address by tax code

`business.vietnam_vietqr_banks_companies.get` · `GET /v2/business/{taxCode}` · passed 3/3 live tests, ~350 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `taxCode` | yes | string | `"0100109106"` |

Example:

```json
{
  "action": "business.vietnam_vietqr_banks_companies.get",
  "inputs": {
    "taxCode": "0100109106"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.vietqr.io.
Publishes llms.txt.


# Razorpay IFSC Bank Branch Lookup

Look up any Indian bank branch from its IFSC code: bank, branch, address and which payment systems (NEFT, RTGS, IMPS, UPI) it supports.

- **Category:** finance
- **Website:** https://ifsc.razorpay.com/
- **API:** https://ifsc.razorpay.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up an Indian bank branch by IFSC code

`finance.razorpay_ifsc_bank_codes.get` · `GET /{ifsc}` · passed 3/3 live tests, ~233 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ifsc` | yes | string | `"SBIN0000001"` |

Example:

```json
{
  "action": "finance.razorpay_ifsc_bank_codes.get",
  "inputs": {
    "ifsc": "SBIN0000001"
  }
}
```

## Site map

Crawled 1 page(s) on https://ifsc.razorpay.com.


# Czech Business Register (ARES)

Look up Czech companies in the Ministry of Finance's ARES register: name, registered office, legal form, VAT number and commercial register entries.

- **Category:** business
- **Website:** https://ares.gov.cz/stranky/vyvojar-info
- **API:** https://ares.gov.cz
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a Czech company by its registration number (IČO)

`business.czech_ares_companies_companies.get` · `GET /ekonomicke-subjekty-v-be/rest/ekonomicke-subjekty/{ico}` · passed 3/3 live tests, ~230 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ico` | yes | string | `"00177041"` |

Example:

```json
{
  "action": "business.czech_ares_companies_companies.get",
  "inputs": {
    "ico": "00177041"
  }
}
```

### Commercial register record: share capital, statutory bodies and history

`business.czech_ares_companies_companies2.get` · `GET /ekonomicke-subjekty-v-be/rest/ekonomicke-subjekty-vr/{ico}` · passed 3/3 live tests, ~332 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ico` | yes | string | `"00177041"` |

Example:

```json
{
  "action": "business.czech_ares_companies_companies2.get",
  "inputs": {
    "ico": "00177041"
  }
}
```

## Site map

Crawled 1 page(s) on https://ares.gov.cz.


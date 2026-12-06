# Health Canada Drug and Device Registers

Look up drugs authorised in Canada by brand name and medical device companies licensed to sell there.

- **Category:** health
- **Website:** https://health-products.canada.ca/api/documentation/dpd-documentation-en.html
- **API:** https://health-products.canada.ca
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search authorised drug products by brand name

`health.ca_health_product_re_drugs.get` · `GET /api/drug/drugproduct/` · passed 3/3 live tests, ~81 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `brandname` | yes | string | `"tylenol"` |
| `type` | yes | string | `"json"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "health.ca_health_product_re_drugs.get",
  "inputs": {
    "brandname": "tylenol",
    "type": "json"
  }
}
```

### Search licensed medical device companies

`health.ca_health_product_re_devices.get` · `GET /api/medical-devices/company/` · passed 3/3 live tests, ~120 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `company_name` | yes | string | `"medtronic"` |
| `type` | yes | string | `"json"` |

Example:

```json
{
  "action": "health.ca_health_product_re_devices.get",
  "inputs": {
    "company_name": "medtronic",
    "type": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://health-products.canada.ca.


# UPCitemdb Barcode Lookup

Look up a product by its barcode number: name, brand, category, images and the prices online shops list it at. Limited to about 100 free lookups a day.

- **Category:** shopping
- **Website:** https://www.upcitemdb.com/wp/docs/main/development/getting-started/
- **API:** https://api.upcitemdb.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Product name, brand, category and shop offers for a barcode

`shopping.upcitemdb_barcode_lo_products.get` · `GET /prod/trial/lookup` · passed 3/3 live tests, ~132 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `upc` | yes | string | `"012000161155"` |

Example:

```json
{
  "action": "shopping.upcitemdb_barcode_lo_products.get",
  "inputs": {
    "upc": "012000161155"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.upcitemdb.com.
Forms found: 1 (0 search).


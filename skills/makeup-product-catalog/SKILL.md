# Makeup Product Catalogue

Browse cosmetics by brand and product type (lipstick, mascara, foundation and more) with prices, shades, ratings and product tags such as vegan or natural.

- **Category:** shopping
- **Website:** https://makeup-api.herokuapp.com/
- **API:** https://makeup-api.herokuapp.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Cosmetics by brand and product type

`shopping.makeup_product_catal_products.get` · `GET /api/v1/products.json` · passed 3/3 live tests, ~1292 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `brand` | yes | string | `"maybelline"` |
| `product_type` | no | string |  |
| `product_tags` | no | string |  |

Example:

```json
{
  "action": "shopping.makeup_product_catal_products.get",
  "inputs": {
    "brand": "maybelline"
  }
}
```

## Site map

Crawled 1 page(s) on https://makeup-api.herokuapp.com.


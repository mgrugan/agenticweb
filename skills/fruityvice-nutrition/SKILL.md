# Fruityvice

Nutrition facts for fruits: calories, sugar, carbohydrates, protein and fat per 100g.

- **Category:** food
- **Website:** https://www.fruityvice.com
- **API:** https://www.fruityvice.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Nutrition facts for a fruit

`food.fruityvice_nutrition_nutrition.get` · `GET /api/fruit/{name}` · passed 3/3 live tests, ~207 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"banana"` |

Example:

```json
{
  "action": "food.fruityvice_nutrition_nutrition.get",
  "inputs": {
    "name": "banana"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.fruityvice.com.
Forms found: 1 (0 search).


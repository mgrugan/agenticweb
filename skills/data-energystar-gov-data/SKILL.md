# data.energystar.gov

Open data published by data.energystar.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.energystar.gov
- **API:** https://data.energystar.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### ENERGY STAR Certified Residential Clothes Washers

`government.data_energystar_data_top2.get` · `GET /resource/bghd-e2wd.json` · passed 3/3 live tests, ~496 ms

Certified models meet all ENERGY STAR requirements as listed in the Version 8.0 and Version 8.1 ENERGY STAR Program Requirements for Clothes Washers that are effective as of February 5, 2018. A detailed listing of key efficiency criteria are available at https://www.energystar.gov/products/appliances/clothes_washers/key_product_criteria

Example:

```json
{
  "action": "government.data_energystar_data_top2.get",
  "inputs": {}
}
```

### ENERGY STAR Certified Smart Thermostats

`government.data_energystar_data_top3.get` · `GET /resource/7p2p-wkbf.json` · passed 3/3 live tests, ~234 ms

Certified models meet all ENERGY STAR requirements as listed in the Version 1.0 ENERGY STAR Program Requirements for Connected Thermostats that are effective as of December 23, 2016. A detailed listing of key efficiency criteria are available at https://www.energystar.gov/products/heating_cooling/smart_thermostats/key_product_criteria.

Example:

```json
{
  "action": "government.data_energystar_data_top3.get",
  "inputs": {}
}
```

### ENERGY STAR Certified Commercial Dishwashers

`government.data_energystar_data_top4.get` · `GET /resource/pk8q-dim8.json` · passed 3/3 live tests, ~790 ms

Certified models meet all ENERGY STAR requirements as listed in the Version 3.0 ENERGY STAR Program Requirements for Commercial Dishwashers that are effective as of July 27, 2021. A detailed listing of key efficiency criteria are available at https://www.energystar.gov/products/commercial_food_service_equipment/commercial_dishwashers/key_product_criteria.

Example:

```json
{
  "action": "government.data_energystar_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.energystar.gov

`government.data_energystar_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.energystar.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_energystar_data_datasets.search",
  "inputs": {
    "domains": "data.energystar.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.energystar.gov.

## Not used

- `/resource/83eb-xbyy.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes


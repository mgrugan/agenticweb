# NHTSA Vehicle Makes and Models

The official US list of vehicle brands and their models, for example every Tesla model or every motorcycle brand.

- **Category:** data
- **Website:** https://vpic.nhtsa.dot.gov/api/
- **API:** https://vpic.nhtsa.dot.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### All models of a vehicle brand

`data.nhtsa_vehicle_catalo_vehicles.get` · `GET /api/vehicles/GetModelsForMake/{make}` · passed 3/3 live tests, ~250 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `make` | yes | string | `"tesla"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "data.nhtsa_vehicle_catalo_vehicles.get",
  "inputs": {
    "make": "tesla",
    "format": "json"
  }
}
```

### All brands that make a type of vehicle

`data.nhtsa_vehicle_catalo_vehicles2.get` · `GET /api/vehicles/GetMakesForVehicleType/{type}` · passed 3/3 live tests, ~393 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `type` | yes | string | `"motorcycle"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "data.nhtsa_vehicle_catalo_vehicles2.get",
  "inputs": {
    "type": "motorcycle",
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://vpic.nhtsa.dot.gov.
Forms found: 5 (3 search).


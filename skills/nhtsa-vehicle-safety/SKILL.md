# NHTSA Vehicle Recalls and Complaints

Official US safety recalls and owner complaints for any car make, model and year, useful for automotive brand and competitor research.

- **Category:** data
- **Website:** https://www.nhtsa.gov/nhtsa-datasets-and-apis
- **API:** https://api.nhtsa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Safety recalls for a make, model and year

`data.nhtsa_vehicle_safety_recalls.get` · `GET /recalls/recallsByVehicle` · passed 3/3 live tests, ~204 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `make` | yes | string | `"honda"` |
| `model` | yes | string | `"accord"` |
| `modelYear` | yes | integer | `2020` |

Example:

```json
{
  "action": "data.nhtsa_vehicle_safety_recalls.get",
  "inputs": {
    "make": "honda",
    "model": "accord",
    "modelYear": 2020
  }
}
```

### Owner complaints filed for a make, model and year

`data.nhtsa_vehicle_safety_complaints.get` · `GET /complaints/complaintsByVehicle` · passed 3/3 live tests, ~1260 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `make` | yes | string | `"honda"` |
| `model` | yes | string | `"accord"` |
| `modelYear` | yes | integer | `2020` |

Example:

```json
{
  "action": "data.nhtsa_vehicle_safety_complaints.get",
  "inputs": {
    "make": "honda",
    "model": "accord",
    "modelYear": 2020
  }
}
```

### Models of a brand in a given year that have recall records

`data.nhtsa_vehicle_safety_vehicles.list` · `GET /products/vehicle/models` · passed 3/3 live tests, ~245 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `modelYear` | yes | integer | `2020` |
| `make` | yes | string | `"honda"` |
| `issueType` | yes | string | `"r"` |

Example:

```json
{
  "action": "data.nhtsa_vehicle_safety_vehicles.list",
  "inputs": {
    "modelYear": 2020,
    "make": "honda",
    "issueType": "r"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.nhtsa.gov.


# Argentina Georef (address normalisation)

Normalise and geocode Argentine addresses and look up official provinces and municipalities with their codes.

- **Category:** places
- **Website:** https://datosgobar.github.io/georef-ar-api/
- **API:** https://apis.datos.gob.ar
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List Argentine provinces with their official codes

`places.argentina_georef_reference.list` · `GET /georef/api/provincias` · passed 3/3 live tests, ~211 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `max` | no | integer |  |

Example:

```json
{
  "action": "places.argentina_georef_reference.list",
  "inputs": {}
}
```

### Normalise and geocode an Argentine address

`places.argentina_georef_geocoding.list` · `GET /georef/api/direcciones` · passed 3/3 live tests, ~212 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `direccion` | yes | string | `"Av Corrientes 1000"` |
| `provincia` | no | string |  |
| `max` | no | integer |  |

Example:

```json
{
  "action": "places.argentina_georef_geocoding.list",
  "inputs": {
    "direccion": "Av Corrientes 1000"
  }
}
```

### Find municipalities by name

`places.argentina_georef_reference2.list` · `GET /georef/api/municipios` · passed 3/3 live tests, ~205 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `nombre` | yes | string | `"rosario"` |
| `max` | no | integer |  |

Example:

```json
{
  "action": "places.argentina_georef_reference2.list",
  "inputs": {
    "nombre": "rosario"
  }
}
```

### Find the province, department and municipality at a point

`places.argentina_georef_geocoding.get` · `GET /georef/api/ubicacion` · passed 3/3 live tests, ~209 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lat` | yes | number | `-34.6037` |
| `lon` | yes | number | `-58.3816` |

Example:

```json
{
  "action": "places.argentina_georef_geocoding.get",
  "inputs": {
    "lat": -34.6037,
    "lon": -58.3816
  }
}
```

## Site map

Crawled 3 page(s) on https://datosgobar.github.io.


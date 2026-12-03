# HERE Tracking

HERE Tracking is a cloud product designed to address location tracking problems for a wide range of Location IoT industry verticals. HERE Tracking also includes end-user mobile and web applications that can be used to demonstrate the product.

- **Category:** places
- **Website:** https://here.com
- **API:** https://tracking.api.here.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Gets the current timestamp

`places.here_tracking_ingestion.get` · `GET /v2/timestamp` · passed 3/3 live tests, ~138 ms

Returns the current server time in seconds since the UNIX epoch. The server time is used to check the validity of the OAuth 1.0 header of a device data ingestion request. Devices must synchronise with the server time to avoid a clock skew. > Note that in the data ingestion request the timestamp is specified in milliseconds.

Example:

```json
{
  "action": "places.here_tracking_ingestion.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://here.com.
Forms found: 1 (0 search).
Publishes llms.txt.

## Not used

- `/aliases/v2`: requires authentication
- `/aliases/v2/health`: housekeeping endpoint (health/version), not useful to people
- `/aliases/v2/trackingId`: requires authentication
- `/aliases/v2/version`: housekeeping endpoint (health/version), not useful to people
- `/aliases/v2/{trackingId}`: requires authentication
- `/aliases/v2/{trackingId}/{type}`: requires authentication
- `/associations/v3/geofences/{geofenceId}`: requires authentication
- `/associations/v3/health`: housekeeping endpoint (health/version), not useful to people
- `/associations/v3/rules/{ruleId}`: requires authentication
- `/associations/v3/sensors/{sensorRuleId}`: requires authentication
- `/associations/v3/version`: housekeeping endpoint (health/version), not useful to people
- `/associations/v3/{trackingId}/geofences`: requires authentication
- `/associations/v3/{trackingId}/rules`: requires authentication
- `/associations/v3/{trackingId}/sensors`: requires authentication
- `/bulkjobs/v4/deviceUploads`: requires authentication
- …and 35 more


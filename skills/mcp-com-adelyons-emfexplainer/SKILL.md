# EMF & Sensor Spike Explainer (Haunt Log)

What caused that EMF, sound, vibration, pressure or light spike: ranked ordinary causes, and…

Hosted MCP server `https://mcp.adelyons.com/emfexplainer/mcp`, listed in the official MCP registry as `com.adelyons/emfexplainer`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explain a sensor reading** (`tools.emfexplainer_explain_reading.get`): Explain a spike on a phone sensor or EMF meter during a ghost hunt or in an old house: the ordinary physical causes, ranked by how well the reading's shape matches, from Haunt Log's Explain-it rule table (16 causes: appliances cycling, wiring and loads, magnets moving, the phone itself or being handled, calibration drift, changing floors, heating and doors, pipes ticking, traffic rumble, mains hum, wind, the building settling, people nearby, lights, animals). Give the kind of reading (emf = magnetic field / EMF meter, sound, vibration, pressure, light; or manual for something noted by hand) an
- **What a phone can and can't measure** (`tools.emfexplainer_phone_sensor_limits.get`): What a phone's sensors can and can't measure, per sensor: emf (magnetometer, what phone EMF meters read), sound (microphone), vibration (accelerometer), pressure (barometer), light, temperature (phones have no room thermometer). Each gives what it measures and in what unit, what counts as a spike, and what it can't do. Also says plainly what no phone can be: a ghost detector, a spirit box, a ghost radar, a thermal camera. Use it when someone asks whether a phone or a ghost app can detect EMF or ghosts (it can't detect ghosts), or how accurate a phone EMF meter is.

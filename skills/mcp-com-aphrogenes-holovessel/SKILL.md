# Holovessel 络宇

Sky and mineral tools from Holovessel: planets, full moons, solar terms, museum minerals.

Hosted MCP server `https://aphrogenes.com/holovessel/mcp`, listed in the official MCP registry as `com.aphrogenes/holovessel`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **The sky now** (`tools.holovessel_sky_now.get`): Calculate the sky the astrolabe shows, with astronomy-engine, for a moment and a place: the Sun's and Moon's altitude, azimuth, ecliptic sign and lunar mansion (二十八宿), the sign rising in the east, the Moon's phase and how much of it is lit, and the next four Moon quarters in UTC. Without a time it uses now; without latitude and longitude, London (on Holovessel's own page, the place the visitor saved). Changes nothing and sends nothing anywhere.
- **Where a planet is now** (`tools.holovessel_planet_now.get`): Where the Sun, the Moon or a planet (Mercury to Saturn) is, calculated with astronomy-engine: sign, distance, light time; for a place (or London) its altitude, whether it is up, next rise and set; retrograde or not; a NASA Eyes link.
- **The 24 solar terms** (`tools.holovessel_solar_terms.get`): The next of the 24 solar terms (the Sun at each 15° of ecliptic longitude), to the minute in UTC and China time, with the term now.
- **Nights worth going out for** (`tools.holovessel_stargazing_nights.get`): Nights worth stargazing from a place: darkness, Moon-free dark hours, Moon lit, forecast cloud (Open-Meteo); at latitude 50°+ the aurora (NOAA SWPC Kp, OVATION). With aurora true and no place: tonight's well-known aurora towns, ranked.
- **What is up tonight** (`tools.holovessel_tonight.get`): What is up tonight from a place, calculated with astronomy-engine: the Moon and the five bright planets above 8° while the Sun is 6° or more down, in the order each is highest, with which way to face, magnitude and constellation; the brightest planet; meteor showers active (IMO calendar); forecast cloud (Open-Meteo) and, far north or south, the aurora (NOAA SWPC).
- **The planetary hours** (`tools.holovessel_planetary_hours.get`): The planetary hours of the day holding a moment, for a place: sunrise and sunset calculated with astronomy-engine, the 12 unequal day hours and 12 night hours, and the planet ruling each by the Chaldean order (a tradition's rule, with sources); the hour now.

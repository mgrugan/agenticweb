# Roarer

Clean, simple iPhone workout tracker: read your programs, workouts, records and measurements.

Hosted MCP server `https://mcp.roarer.app/mcp`, listed in the official MCP registry as `app.roarer/roarer`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Roarer** (`tools.roarer_about_roarer.get`): Returns a short public description of the Roarer workout tracker. Needs no sign-in and reads no user data.
- **Find exercises** (`tools.roarer_find_exercises.search`): Searches the Roarer exercise catalog by name or muscle group and returns ids, names, muscle groups and whether the exercise is measured in repetitions or time. When the user is signed in with workout access, their own custom exercises are included. Returns at most 100 items.
- **Browse program catalog** (`tools.roarer_browse_program_catalog.get`): Lists the ready-made training programs in the Roarer catalog with level, length in weeks and number of workouts. Needs no sign-in.

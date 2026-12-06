# Snuug room calculators

14 room calculators in cm: rug size, sofa fit, TV height, paint, curtains, lighting and more.

Hosted MCP server `https://snuug.app/mcp`, listed in the official MCP registry as `app.snuug/room-tools`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Rug size calculator** (`tools.room_tools_rug_size.get`): Use when someone asks what size rug fits their living room or goes under or in front of their sofa. Returns the UK and US stock rug sizes that run past each end of the sofa and leave bare floor to the walls.
- **Sofa fit calculator** (`tools.room_tools_sofa_fit.get`): Use when someone asks whether a sofa will fit: through a door, round a hall, up the stairs, and, when room is yes, in the room itself. Applies the furniture shops’ straight, tipped-back, on-end and swing tests, the same opening tests on the stairs, and, only when asked, a wall and walkway check. Grades each ok, tight or no; a walkway under the least main walkway is tight, never no. The two-thirds wall figure is a proportion cue in the notes, not a pass or a fail.
- **TV height and distance calculator** (`tools.room_tools_tv_height_distance.get`): Use when someone asks how high to mount or hang a TV, whether it can go above a fireplace, or how far to sit from a screen of a given size. Returns the centre height, the edges, the viewing angles and the THX and SMPTE seat distances.
- **Picture hanging height calculator** (`tools.room_tools_picture_height.get`): Use when someone asks how high to hang a picture, a print, a mirror or art, on an open wall or above a sofa, bed or sideboard. Returns the hook’s height from the floor and checks the art’s width against the furniture.
- **Room size calculator** (`tools.room_tools_room_size.get`): Use when someone asks for a room’s floor area, perimeter, volume or carpet and skirting amounts, or what a size such as 3 × 4 m or 12 × 12 ft means (a box room, a single or double bedroom). Handles L-shaped rooms and bay windows.
- **Home size calculator** (`tools.room_tools_home_size.get`): Use when someone asks how big a flat or house should be for a number of people or bedrooms, whether a home or bedroom is big enough, or what England’s nationally described space standard requires. England only; it is a planning standard for new homes.

# NOGA Movement

Book NOGA Movement live Pilates and barre classes, readings, and the Pilates+ teacher certification.

Hosted MCP server `https://agentdoorway.nogamovement.com/mcp`, listed in the official MCP registry as `com.nogamovement/agent-doorway`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About NOGA Movement** (`media.agent_doorway_about_noga.get`): Overview of NOGA Movement: what it offers, pricing basics, and key links.
- **List classes and sessions** (`media.agent_doorway_list_services.get`): Lists every bookable NOGA live class and private session (readings, mentorship) with price, length and description.
- **Live class schedule** (`media.agent_doorway_get_class_schedule.get`): Returns upcoming live NOGA classes with times (Eastern), spots left, price, and the ids needed to book.
- **Teacher trainings and certification** (`media.agent_doorway_get_teacher_trainings.get`): Returns details of the Pilates+ Mat Teacher Certification (price, what's included, enroll link) and the NOGA Foundation and Define Barre trainings.
- **Find a Pilates+ instructor** (`media.agent_doorway_find_pilates_plus_instructor.search`): Searches the official directory of Pilates+ certified instructors by city or state, or for ones who teach online.

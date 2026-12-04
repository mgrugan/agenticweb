# DriveLab Booking

Find Swiss driving lessons, live availability, VKU, first aid and WAB courses; book on the website.

Hosted MCP server `https://drivelab.ch/wp-json/drivelab-mcp/v1/mcp`, listed in the official MCP registry as `ch.drivelab/booking`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find driving lessons** (`media.booking_search_driving_lessons.search`): Find published driving-school profiles and bookable individual services for a Swiss town. Reuses DriveLab location coverage and ordering. Prices are per listed service; fees and final total are checked on the website. Use get_lesson_availability with returned instructor_id and service_id for free slots. Does not book.
- **Find group courses** (`media.booking_search_courses.search`): Find upcoming VKU, first aid/Nothelfer or WAB courses by town, with teaching language, prices, all sessions, availability and existing booking links. list_course_locations gives coverage. WAB can use existing partner booking calendars; unknown/stale availability is explicitly labelled. Does not reserve or pay.
- **List group-course coverage** (`media.booking_list_course_locations.get`): List towns with published upcoming DriveLab group-course listings and the WAB partner calendars supported by search_courses. Listing a town is not a promise of free seats.

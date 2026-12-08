# Foundations Counseling

Counselors, services, offices, fees, and intake at Foundations Counseling, Northern Colorado.

Hosted MCP server `https://mcp.foundationscounselingllc.com/mcp`, listed in the official MCP registry as `com.foundationscounselingllc/practice`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Practice overview** (`tools.practice_get_practice_info.get`): Facts about Foundations Counseling LLC, a private-pay, talk-therapy practice in Northern Colorado with offices in Fort Collins (2), Loveland, and Windsor, plus online sessions: what it offers, what it does not provide, payment model, languages, and how to start. Use this first for general questions about the practice.
- **Find counselors** (`tools.practice_find_counselors.search`): List Foundations counselors, optionally filtered by service (use list_services for ids), office, Spanish-language counseling, online sessions, or the client's age. For a child or teen, pass their age: each counselor's published ages differ (for example 4+, 12+, 3-12 and 18+), and the child-teen-therapy tag alone does not mean a counselor sees young children. Results come back in a neutral, rotating order and are never ranked by fit: Foundations matches each client with a counselor first, and the free consultation is with that matched counselor. Availability is not published per counselor, so t
- **Counselor profile** (`tools.practice_get_counselor.get`): Published profile for one Foundations counselor: credentials as listed, offices, ages and populations served, therapies, education, services and approaches, and profile URL. Does not include availability, which is never published per counselor.
- **Services** (`tools.practice_list_services.get`): All talk-therapy services Foundations lists, grouped the way the website groups them: who we help, what we help with, and how we work (approaches). Each service has an id usable with find_counselors and get_service. Discontinued offerings such as group therapy and seminars are excluded.
- **Service detail** (`tools.practice_get_service.get`): One service: summary, page URL, which counselors list it on their profiles, and which offices they practice in.
- **Offices and hours** (`tools.practice_get_locations.get`): The four Foundations offices (Fort Collins Horsetooth Road, Fort Collins Harmony Road, Loveland, Windsor): addresses, hours, phone, map links, and which counselors practice at each.

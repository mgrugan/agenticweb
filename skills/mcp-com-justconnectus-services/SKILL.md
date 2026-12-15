# JustConnectUs: service providers in Israel

Service providers in Israel by service and place: tradespeople, tutors, therapists. No sign-in.

Hosted MCP server `https://mcp.justconnectus.com/services`, listed in the official MCP registry as `com.justconnectus/services`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find service providers in Israel** (`places.services_search_service_providers_in.search`): Local service providers in Israel from the JustConnectUs directory: tradespeople, home services, tutors, health and wellness, professional services and more, by service and place, 20 a page. Use when: the person needs a provider in Israel: "find me an English-speaking plumber in Modiin", "a math tutor in Ra'anana for a 10th grader", "movers in Haifa", "a family therapist in Gush Etzion", "an accountant who works with olim". Not for: one named business (get_service_provider), or jobs. Input: `service` in the person's words; `location`, a city, neighbourhood or area in Israel in English (provide
- **Kinds of service providers** (`places.services_list_service_categories.get`): The kinds of service providers in the JustConnectUs directory in Israel, grouped by field, with how many providers each has, in all of Israel or in one place. Use when: the person asks what kinds of providers there are ("what services can I find in Ra'anana?"), or a search found nothing and a nearby category might fit. Not for: the providers themselves. Input: `query`, words in category names ("tutor"); `location`, a city, neighbourhood or area in Israel. Both optional. Returns: `fields[]` with `name` and `categories[]` (`name`, `slug`, `providers`), only categories with providers; `location` 

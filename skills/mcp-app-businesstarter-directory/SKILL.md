# BusinessStarter Classes & Studios

Search verified BusinessStarter studios, classes & workshops, quote pricing, and book via Stripe.

Hosted MCP server `https://www.businesstarter.app/api/mcp`, listed in the official MCP registry as `app.businesstarter/directory`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Verified Studios Directory** (`media.directory_search_studios.search`): Search verified active studios running on BusinessStarter by name, suburb/city location, or category (e.g. art-classes, tutoring, pottery). Returns each studioSlug, description, location, canonical URL, and public MCP endpoint.
- **Search Classes & Events Across Studios** (`media.directory_search_directory_offerings.search`): Search live classes, trials, workshops, holiday camps, weekly slots, and shop items across verified BusinessStarter studios (zero raw seat counts). Filter by studioSlug, keyword query, location, age, audience, dayOfWeek (1=Mon..7=Sun), or bookingMode.
- **List BusinessStarter Plans & Savings** (`media.directory_list_plans.get`): List BusinessStarter plans, exact AUD pricing, 30-day free trial eligibility, Managed Starter vs Full Site limits, commission savings vs 20% third-party marketplaces (keep 100% of revenue minus standard Stripe fees), AI usage policy, Live Interactive Demo (https://demo.businesstarter.app), and /setup link.
- **List Supported Business Verticals** (`media.directory_list_industries.get`): List all 26 supported class and booking business verticals (/for/*) with examples, category, canonical setup URLs, and Live Demo preview guidance.
- **Get BusinessStarter Platform Overview** (`media.directory_get_platform_info.get`): Get BusinessStarter platform overview, 0% marketplace commission comparison (save vs 20% marketplaces), 3-step launch workflow, data ownership and security guarantees, FAQs, Live Interactive Demo (https://demo.businesstarter.app), and /setup onboarding entrypoint.

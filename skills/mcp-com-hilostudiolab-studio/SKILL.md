# Hilo Studio

Madrid studio for branding and interactive 3D web: services, prices, work, Lab demos, quotes.

Hosted MCP server `https://hilostudiolab.com/mcp`, listed in the official MCP registry as `com.hilostudiolab/studio`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Studio overview** (`tools.studio_hilo_studio_overview.get`): Who Hilo Studio is: what it does, where it is, languages, how it works, awards and how to contact it. Call this first for general questions.
- **List services** (`tools.studio_hilo_list_services.get`): All services Hilo Studio offers, with a short summary, starting price and URL. Use hilo_get_service for the full detail of one.
- **Get pricing** (`tools.studio_hilo_get_pricing.get`): Hilo Studio's packages with starting prices (EUR, VAT not included), what each includes and typical timeline, plus the starting price for custom work.
- **List projects** (`tools.studio_hilo_list_projects.get`): Portfolio of Hilo Studio: each project with sector, type, services involved, live URL and case-study URL.
- **List Lab experiments** (`tools.studio_hilo_list_lab_experiments.get`): Hilo Studio's Lab: experiments the studio builds to push interactive 3D (WebGL, shaders, AR, interactive courses…), each with a live demo you can open.
- **List blog posts** (`tools.studio_hilo_list_blog_posts.get`): Articles from Hilo Studio's blog (3D web costs, WebGL, configurators, AR, interactive training…), newest first.

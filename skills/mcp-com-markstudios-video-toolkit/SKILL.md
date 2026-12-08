# Mark Studios Video Toolkit

Video project tools: platform specs, editing briefs, SRT/WebVTT conversion, turnaround times.

Hosted MCP server `https://mcp.markstudios.com/mcp`, listed in the official MCP registry as `com.markstudios/video-toolkit`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get platform video specs** (`media.video_toolkit_get_platform_video_specs.get`): Maximum length, recommended aspect ratio and resolution for short-form video on YouTube Shorts, Instagram Reels, Facebook Reels, TikTok, Snapchat Spotlight and LinkedIn, read from each platform's own help and developer pages, with the source link for every figure. Use when someone asks how long a Short/Reel/TikTok can be or what size to export.
- **Get video editing turnaround** (`media.video_toolkit_get_editing_turnaround.get`): Standard Mark Studios editing turnaround windows by format (vlog, YouTube, talking head, short-form batch, ad, corporate, course, VSL, wedding, monthly plan), plus when the clock starts, rush speeds and revision timing.
- **Start a video project** (`media.video_toolkit_start_video_project.get`): Returns a link to the Mark Studios instant quote (start.markstudios.com), preselected for the chosen service, and what happens after: questions about the footage, a price on screen, then upload. It only builds a link; it sends nothing and collects no personal data. Use when the user says they want to hire an editor or get a quote.
- **Get monthly editing plans** (`media.video_toolkit_get_monthly_editing_plans.get`): The four Mark Studios monthly video editing plans with price and what each includes (long videos, Shorts, thumbnails), from markstudios.com/pricing. Use when the user asks what ongoing video editing costs.

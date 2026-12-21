# Folksee

What to say in a group video message, facts about Folksee, and a link to start a reel.

Hosted MCP server `https://mcp.folksee.com/mcp`, listed in the official MCP registry as `com.folksee/folksee`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Folksee facts** (`media.folksee_get_folksee_info.get`): Looks up current facts about Folksee, a website where a group records short videos for one person and every video plays back in order in one private reel. Use this when someone asks what Folksee is, how it works, what it costs, its limits or who can see a reel, or how to collect video messages from a group with Folksee. Returns text from folksee.com with page links. Folksee doesn't make video with AI and has no editing or music. It doesn't include ideas for what to say in a video.
- **What to say in a video message** (`media.folksee_get_message_ideas.get`): Use this when someone asks what to say in a video message, like 'What do I say in a farewell video for a coworker?' Returns short message starters, memory prompts and recording tips for a birthday, farewell, retirement, wedding, memorial or similar occasion. Parts in [brackets] are for the person to fill in.
- **Questions for a group video** (`media.folksee_get_video_questions.get`): Returns questions an organizer can ask everyone to answer on video for one person. Use this when someone is planning a group or tribute video and wants questions or prompts for the whole group.
- **Get a link to start a reel** (`media.folksee_get_reel_start_link.get`): Makes a link that opens Folksee's start page with the occasion, name and date filled in. Use this when someone wants to start a group video on Folksee. It doesn't create a reel or an account: the person opens the link, adds a photo, signs in and saves. The date is when videos are needed by, usually a few days before the event.

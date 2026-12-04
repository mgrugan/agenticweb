# Faceabot YouTube transcript

What is said in a YouTube video: transcript with timestamps, title and channel. Free, no key.

Hosted MCP server `https://youtube.faceabot.com/mcp`, listed in the official MCP registry as `com.faceabot/youtube`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get a YouTube video's transcript** (`media.youtube_get_youtube_transcript.get`): Returns the title, channel, duration and full transcript (subtitles or automatic captions) of a public YouTube video, with a timestamp every 30 seconds. In the video's original language by default; can translate the captions (lang). Use when: you need to know what is said in a YouTube video, summarize it or quote it. Example: {"video":"https://www.youtube.com/watch?v=dQw4w9WgXcQ"}
- **List a YouTube channel's latest videos** (`media.youtube_list_channel_videos.get`): Lists the most recent public videos of a YouTube channel (up to 15, from YouTube's official public feed): title, date, views, address, and whether it is a Short. Use when: you need to know what a channel published lately, then read a video with get_youtube_transcript. Example: {"channel":"@YouTube"}

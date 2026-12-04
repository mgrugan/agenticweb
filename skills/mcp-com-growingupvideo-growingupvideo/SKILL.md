# GrowingUpVideo

Turn photos of a person, couple, or pet across the years into an AI growing-up morph video.

Hosted MCP server `https://growingupvideo.com/mcp`, listed in the official MCP registry as `com.growingupvideo/growingupvideo`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What GrowingUpVideo makes and costs** (`media.growingupvideo_get_offer.get`): Describe GrowingUpVideo: an AI video that morphs through photos of one person, couple, or pet across the years. Returns what it is, how it works, prices, and privacy. Call it when the user asks what they can do with old photos, wants a birthday/graduation/wedding/memorial video from photos, or asks about price.
- **How to choose photos** (`media.growingupvideo_photo_tips.get`): Advice on which photos to pick for a growing-up video (count, ages, framing, quality). Call it before the user starts choosing photos.
- **Start a growing-up video** (`media.growingupvideo_start_video.get`): Get the link where the user makes their video. Call it once the user wants to make one. Give them the link: they sign in, add photos from their phone or computer, check the crops and order, and pay there. Never pay or enter card details for them.

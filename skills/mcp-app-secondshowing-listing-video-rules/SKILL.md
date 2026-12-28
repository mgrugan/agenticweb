# Second Showing: listing video rules

MLS video rules, agent ad rules by US state and in 5 countries, edited photo labels, videos.

Hosted MCP server `https://secondshowing.app/mcp`, listed in the official MCP registry as `app.secondshowing/listing-video-rules`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **MLS rules for listing videos** (`media.listing_video_rules_mls_video_rules.get`): What a US MLS says about agent branding in listing videos and virtual tours: the rule in its own words, what has to come out of the video, the source and its date. Use it before a listing video or virtual tour goes into an MLS. Give an MLS name or a state. Leave both out for the list of MLSs covered.
- **What a property advert has to state** (`media.listing_video_rules_listing_ad_requirements.get`): What a property advert has to state in Germany, France, Spain, the United Kingdom, Dubai or a US state, each item with the legal text and its source. For the US it covers what an agent has to show: brokerage name, license number, brokerage phone, size and video rules, plus AI photo edit disclosure in California and Wisconsin. Explanations are in the language of that market. Use it when writing or checking a listing, a social post or a video for a property there.
- **Label rules for edited listing photos** (`media.listing_video_rules_altered_photo_disclosure.get`): What to disclose when a listing photo was virtually staged, AI-edited or digitally altered: the label, whether the original photo has to be shown or linked, whether the label may go on the picture itself, the rule in its own words and its source. Covers California and Wisconsin law and the rules of CRMLS, San Diego MLS, ARMLS and MIBOR. Use it before an edited photo goes into a listing, an MLS or a video.
- **Get a listing video made from photos** (`media.listing_video_rules_get_listing_video_made.get`): How to turn listing photos into two finished videos: a vertical one for Instagram and TikTok with the agent's name on it, and a widescreen one for the MLS with no name, logo, phone number or on-screen text. Returns price, delivery time, what to send and the page to order from. Nothing is bought by calling this.

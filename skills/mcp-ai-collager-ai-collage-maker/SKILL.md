# Photo Mosaic & AI Collage Maker - Collager.ai

Photo mosaic maker and AI photo collage maker: turn your own photos into a mosaic or a collage.

Hosted MCP server `https://collager.ai/mcp`, listed in the official MCP registry as `ai.collager/ai-collage-maker`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List collage shapes** (`tools.ai_collage_maker_list_collage_shapes.get`): Shows the menu of Collager.ai photo collages with a real example: the shapes make_shape_collage can draw (hearts of 27-164 photos, numbers, words, I love you, circle, star, flower, grid, your own mask) and how many photos fill each without repeats. Call it first when the user only mentions Collager.ai, says hello to it, or asks what it can make.
- **Show photo mosaic styles** (`tools.ai_collage_maker_list_mosaic_styles.get`): Shows the looks of a Collager.ai photo mosaic (one large picture made of hundreds or thousands of small photos) with example images: soft classic, clean subject, stronger mosaic, uniform or mixed tile sizes. Use before start_photo_mosaic when the user wants to choose a style.
- **Start a photo mosaic on collager.ai** (`tools.ai_collage_maker_start_photo_mosaic.get`): Gives the link where the user builds a photo mosaic: one main photo recreated from many small photos (best with 100-2000 photos - family archive, wedding, team, school year). The user uploads the photos on collager.ai, picks the style, and the site builds a watermarked preview in minutes. Call it only after the user has decided to make a photo mosaic; to show the options first, use list_mosaic_styles.

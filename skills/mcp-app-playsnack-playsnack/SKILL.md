# PlaySnack

Party games for groups: game picks, rules, and a room link everyone joins on their own phone.

Hosted MCP server `https://playsnack.app/mcp`, listed in the official MCP registry as `app.playsnack/playsnack`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recommend party games** (`tools.playsnack_recommend_games.get`): Recommends PlaySnack party games for a group of a given size (friends, coworkers, a class, family), optionally matching a mood and a length in minutes. Each game runs in a phone's web browser, with everyone on their own phone, in one place or apart. Returns up to 5 games, best match first, each with its game_id (the input of get_game and open_friend_room), player range, length and page link; note explains when the group is larger than a friends room. 인원·분위기·시간에 맞는 PlaySnack 파티 게임을 최대 5개 추천합니다(각자 폰 브라우저로 해요).
- **List games** (`tools.playsnack_list_games.get`): Lists every PlaySnack game with its game_id, title, player range, length and page link — for browsing, or for finding a game_id by name. together_only: true keeps only the games played together, each on their own phone. PlaySnack 게임 전체 목록(game_id·이름·인원·시간).

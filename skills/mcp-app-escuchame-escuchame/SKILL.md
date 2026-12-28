# Escúchame — Spanish Listening

Spanish listening practice: graded audio clips, numbers drills and AP/IB/DELE-style exam tasks.

Hosted MCP server `https://api.escuchame.app/mcp`, listed in the official MCP registry as `app.escuchame/escuchame`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Spanish Listening Clip (Gist or Dictation)** (`tools.escuchame_practice_spanish_listening.get`): Loads one fresh leveled Spanish speaker video (or audio) clip for open comprehension (mode: "gist") or exact transcription (mode: "dictation"), with blind-first playback, 0.7x slow replay, and phrase-by-phrase reveal inside the player. Also supports replaying a previous clip focused on a specific phrase via replay_attempt_id + focus_phrase_id. Present ONLY a short prompt asking what the learner understood (never guess the Spanish text), wait for their reply, then call check_listening_answer.
- **Exam-Style Spanish Listening Question** (`tools.escuchame_practice_exam_listening.get`): Loads one reviewed exam-style Spanish listening video clip (AP, IB Spanish B, GCSE, DELE, SIELE, or general CEFR) with an A/B/C/D comprehension question and progressive reveal player. Present ONLY the question and A/B/C/D options without guessing the Spanish transcript, wait for the learner to reply, then call check_listening_answer. Never claim official exam-board affiliation or predict exam scores.
- **Spanish Numbers Sprint (Prices, Times & Travel)** (`tools.escuchame_practice_spanish_numbers.get`): Loads a compact batch of 1 to 3 spoken Spanish number clips (default 3) for prices, clock times, travel codes/phones, large numbers, or 1–100. Ask the learner to reply with all amounts in order, then call check_listening_answer with indexed answers.

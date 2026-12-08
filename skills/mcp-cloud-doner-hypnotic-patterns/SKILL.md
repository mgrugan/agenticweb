# Learn Python with Hypnotic Patterns

Learn Python by building glowing math patterns: lessons, scripts, quiz checks and concepts.

Hosted MCP server `https://hypnoticpatterns.doner.cloud/mcp`, listed in the official MCP registry as `cloud.doner/hypnotic-patterns`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the patterns** (`tools.hypnotic_patterns_list_patterns.get`): The patterns of the channel: each one simple rule (the golden angle, the Galton board, Turing patterns…), its category, whether it has a Python lesson and at what level, with links to its page and newest video.
- **The Python course, in order** (`tools.hypnotic_patterns_learning_path.get`): The free Python course in its order: each lesson builds one pattern in a short numpy/matplotlib script, from arrays and loops (Beginner) to randomness and recursion (Intermediate) to simulations and grids (Advanced). Each lesson with what it teaches and its link. Optionally only one level.
- **A lesson, step by step** (`tools.hypnotic_patterns_get_lesson.get`): One lesson of the course: the question the pattern asks, why it works at three depths, the formula, its script line by line with explanations, exercises with hints, a quiz and flashcards. Exercise answers and quiz keys are left out on purpose: use check_answer once the learner has tried.
- **The Python script of a pattern** (`tools.hypnotic_patterns_get_code.get`): The whole Python script of a pattern (numpy and matplotlib, under 80 lines), as the lesson and the site show it and as the site’s tests run it, with how to run it, what to change to see something new, and a Google Colab notebook to run it in a browser.
- **Check an answer** (`tools.hypnotic_patterns_check_answer.get`): For a quiz question of a lesson: says whether the answer is right, which option is, and why. For an exercise: gives its hint and its reference answer to compare the learner’s attempt with (this server does not grade free text and never runs code); offer the hint first and the reference only after a try.

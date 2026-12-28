# Aim Trainer

Test your aim in the chat, convert your sens and make crosshairs for Valorant and CS2.

Hosted MCP server `https://aim-trainer.com/api/mcp`, listed in the official MCP registry as `com.aim-trainer/aim-trainer-com`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Aim test** (`tools.aim_trainer_com_start_aim_test.get`): Opens a playable aim test in the app window: click 30 or 60 targets as fast as possible, or shrinking targets for 30 seconds. After the run it shows time per target, accuracy, a map of every click around the target and the time by direction. The score exists only once the user has played.
- **Reaction time test** (`tools.aim_trainer_com_test_reaction_time.get`): Opens a reaction time test in the app window with five tries: a field that turns green, a beep, or the five red start lights of Formula 1 going out. It shows the average and the best in milliseconds and, for the green field, the average of the user's age group from a study of 1,469 adults.
- **Click speed test** (`tools.aim_trainer_com_test_click_speed.get`): Opens a clicks-per-second test in the app window for the left button, the right button or the spacebar. The clock starts with the first click; afterwards it shows clicks per second, the number of clicks and a bar for every second.
- **Mouse test** (`tools.aim_trainer_com_test_mouse.get`): Checks the user's mouse in the app window: every button and the wheel, with double clicks a finger did not make marked by the gap in milliseconds, or the live polling rate in hertz with its peak and average.
- **Find crosshairs** (`tools.aim_trainer_com_find_crosshairs.search`): Lists the website's starter crosshairs for Valorant and Counter-Strike 2, such as dots, small crosses and T-shapes, each drawn and with the code that imports it into the game.
- **Make a crosshair** (`tools.aim_trainer_com_make_crosshair.get`): Makes a crosshair for Valorant or Counter-Strike 2 and returns its import code, for Counter-Strike 2 the console commands too. It starts from a starter, from a pasted code or from the maker's own, and applies the settings given. The app window shows it at real size and lets the user edit it.

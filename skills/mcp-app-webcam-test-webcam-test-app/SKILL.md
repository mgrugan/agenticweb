# Webcam Test

Test your webcam, mic and speakers in the chat, and fix a camera that does not work.

Hosted MCP server `https://webcam-test.app/api/mcp`, listed in the official MCP registry as `app.webcam-test/webcam-test-app`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Test the webcam** (`tools.webcam_test_app_test_webcam.get`): Opens a live webcam test in the app window: the picture, its real resolution, counted frame rate, light, sharpness and colour, with one verdict. The camera starts when the user presses Start and the browser's question is answered. The picture stays on the device; only the numbers and the verdict reach the chat.
- **Test the microphone** (`tools.webcam_test_app_test_microphone.get`): Opens a live microphone test in the app window: level, voice, room noise and clipping with one verdict, and a recording that plays back. The microphone starts when the user presses Start and the browser's question is answered. The sound stays on the device; only the numbers and the verdict reach the chat.
- **Test speakers or headphones** (`tools.webcam_test_app_test_speakers.get`): Plays test sounds in the app window: left and right, a sound that moves from side to side, a sweep from 20 Hz to 20 kHz to find the highest pitch heard, bass steps, phase, a tone of any frequency, and white or pink noise. Each sound starts with a button.
- **Check before a call** (`tools.webcam_test_app_check_before_call.get`): Checks camera, light, microphone and speakers together in the app window before a Teams, Google Meet or Zoom call, with one ready line, and gives the steps of that app's own test. The devices start when the user presses Start. Picture and sound stay on the device.
- **Fix a camera or microphone** (`tools.webcam_test_app_fix_camera_or_microphone.get`): Finds the cause of a camera or microphone that does not work and gives the steps in order for that system, laptop, browser or app, including Windows errors such as 0xA00F4244 and 0xA00F4243. The app window can check the real device and correct the cause.
- **Turn on the camera** (`tools.webcam_test_app_turn_on_camera.get`): Gives the steps that turn a camera on: the key or shutter of that laptop, the switches of the system, and the permission in the browser. The app window can check that the camera is on.

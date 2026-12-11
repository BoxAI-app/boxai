# BoxAI

**Latest version: v1.3.9** · [Release notes](https://github.com/BoxAI-app/boxai/releases/latest) · [Landing page](https://boxai-app.github.io/boxai/)

Three builds: two for Windows, one Android app. Everything runs on your own PC with [Ollama](https://ollama.com) and the `qwen3.5:9b` model. No account, no sign-in, no API key, nothing uploaded.

## Downloads

| File | Size | What it is |
|---|---|---|
| [BoxAI.exe](https://github.com/BoxAI-app/boxai/releases/latest/download/BoxAI.exe) | 105 MB | **For Windows** - the agent: chat, real file editing, terminal commands you approve, web search, image reading, live HTML preview. |
| [BoxAIMobile.exe](https://github.com/BoxAI-app/boxai/releases/latest/download/BoxAIMobile.exe) | 105 MB | **For Mobile** - runs on the same PC, starts the phone chat server and shows the address your phone connects to. Chat only: no files, no commands. |
| [BoxAI.apk](https://github.com/BoxAI-app/boxai/releases/latest/download/BoxAI.apk) | 86 KB | **For Android** - install on the phone: real app icon, full screen, no browser bar. Asks once for the PC address, then remembers it. |

The two .exe files run on Windows. BoxAIMobile.exe runs on the PC and hands the phone its address; the model never runs on the phone. BoxAI.apk is the phone side of that pair.

## Installing the Android app

1. Download `BoxAI.apk` on the phone from the release page above.
2. Open it - Android warns about an unknown app, choose install anyway. It is unsigned, not harmful.
3. Start `BoxAIMobile.exe` on the PC and type the address it shows into the app once.
4. Phone and PC must be on the same Wi-Fi, and allow the port in Windows Defender Firewall.

## First run

1. Install [Ollama](https://ollama.com/download) - BoxAI.exe starts it if it is installed and offers to download it if it is not.
2. Open BoxAI.exe. It goes straight into a chat. The gear at the bottom left holds the working folder.
3. Chats can be renamed, pinned, moved up or deleted from the `...` menu on each row.
4. For the phone: open BoxAIMobile.exe on the same PC, copy the link it shows, open it in your phone browser on the same Wi-Fi.

## Notes

- Unsigned builds, so Windows SmartScreen warns once on first launch.
- No token or credit limits anywhere: unlimited by design.

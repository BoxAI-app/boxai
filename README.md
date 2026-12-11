# BoxAI

**Latest version: v1.4.0** · [Release notes](https://github.com/BoxAI-app/boxai/releases/latest) · [Landing page](https://boxai-app.github.io/boxai/)

Three builds: two for Windows, one Android app. Everything runs on your own PC with [Ollama](https://ollama.com) and the `qwen3.5:9b` model. No account, no sign-in, no API key, nothing uploaded.

## Downloads

| File | Size | What it is |
|---|---|---|
| [BoxAI.exe](https://github.com/BoxAI-app/boxai/releases/latest/download/BoxAI.exe) | 105 MB | **For Windows** - the agent: chat, real file editing, terminal commands you approve, web search, image reading, live HTML preview. Settings -> Phone starts the phone server. |
| [BoxAI.apk](https://github.com/BoxAI-app/boxai/releases/latest/download/BoxAI.apk) | 84 KB | **For Android** - install on the phone: real app icon, full screen, no browser bar. Asks once for the PC address, then remembers it. |

One Windows program and one Android app. BoxAI.exe does everything on the PC and, from Settings -> Phone, gives the phone its address; the model never runs on the phone.

## Installing the Android app

1. Download `BoxAI.apk` on the phone from the release page above.
2. Open it - Android warns about an unknown app, choose install anyway. It is signed with a local release key, just not a store certificate.
3. In BoxAI.exe open the gear at the bottom left -> Phone -> Start, then type the address it shows into the app once.
4. Phone and PC must be on the same Wi-Fi, and allow the port in Windows Defender Firewall.

## First run

1. Install [Ollama](https://ollama.com/download) - BoxAI.exe starts it if it is installed and offers to download it if it is not.
2. Open BoxAI.exe. It goes straight into a chat. The gear at the bottom left holds the working folder.
3. Chats can be renamed, pinned, moved up or deleted from the `...` menu on each row.
4. For the phone: gear -> Phone -> Start in BoxAI.exe, copy the address into BoxAI.apk, keep phone and PC on the same Wi-Fi.

## Notes

- Unsigned builds, so Windows SmartScreen warns once on first launch.
- No token or credit limits anywhere: unlimited by design.

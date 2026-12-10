# JewAI

Two Windows builds. Everything runs on your own PC with [Ollama](https://ollama.com) and the `qwen3.5:9b` model.

## Downloads

| File | Size | What it is |
|---|---|---|
| [JewAI.exe](https://github.com/efebabupcdebabu-design/jewai/releases/download/v1.0.0/JewAI.exe) | 105 MB | The agent: chat, file editing, terminal commands you approve, web search, image reading, HTML preview. |
| [JewAIMobile.exe](https://github.com/efebabupcdebabu-design/jewai/releases/download/v1.0.0/JewAIMobile.exe) | 105 MB | Phone chat server: starts a local server and shows the link you open on your phone. Chat only, no files or commands. |

Both are Windows programs. JewAIMobile.exe runs on the PC and hands the phone a link; nothing runs the model on the phone itself.

## First run

1. Install [Ollama](https://ollama.com/download) — JewAI.exe offers to do it for you on first launch.
2. Open JewAI.exe, type your name, pick a working folder.
3. For the phone: open JewAIMobile.exe on the same PC, copy the link it shows, open it in your phone browser while on the same Wi-Fi.

## Notes

- No account, no API key, no upload. The model runs locally.
- Builds are unsigned, so Windows SmartScreen warns once on first launch.
- Daily token limit is off by default and can be set in the sidebar.

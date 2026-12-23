<div align="center">

<h1><img src="assets/icon.svg" width="46" align="middle" alt="" /> Zain</h1>

**Bolo. Zain kar dega.**

Control your Windows PC or Mac by voice in **Hindi, English or Hinglish**.

[![Windows and macOS](https://img.shields.io/badge/OS-Windows%20%2B%20macOS-0e7490?style=flat-square)](#download)
[![MIT license](https://img.shields.io/badge/license-MIT-475569?style=flat-square)](LICENSE)

<img src="media/zain-demo.gif" width="840" alt="Zain dashboard, the Hey Zain voice settings, Connections and the floating bar taking a command." />

<sub>Zain v0.9.8 based on Jiwa v0.9.3</sub>

</div>

## Download

[![Download Zain for Windows](https://img.shields.io/badge/Download-Windows-125bcb?style=for-the-badge)](https://github.com/zainpapi/zana/releases/latest/download/Zain-Windows-Setup.exe)
[![Download Zain for Mac](https://img.shields.io/badge/Download-Mac%20%C2%B7%20Apple%20silicon-282d40?style=for-the-badge&logo=apple&logoColor=white)](https://github.com/zainpapi/zana/releases/latest/download/Zain-Mac-AppleSilicon.dmg)

[Windows portable ZIP](https://github.com/zainpapi/zana/releases/latest/download/Zain-Windows-Portable.zip) · [All releases](https://github.com/zainpapi/zana/releases) · [Installation & permissions](docs/guide.md#first-launch)

<sub>Windows 10/11 x64 (unsigned) · Apple silicon Mac (not notarized).</sub>

## What you can do

- **Browse** — “Naye tab mein YouTube kholo.” → “Aadha page neeche scroll karo.”
- **Point and click** — “Review button par mouse le jao.” → “Right wala.” → “Ab ispe click karo.”
- **Take notes** — “Notepad kholo.” → “Type meeting at ten.”
- **Arrange windows** — “Chrome aur Notepad side by side laga do.”
- **Save a screenshot** — “Screenshot lo.” Find the PNG in `Pictures/Zain`.

**Ctrl + Space** toggles the floating bar. **Esc** stops the current task.

## Set up Zain

| 1 · Connect a model | 2 · Enable voice on Windows |
| --- | --- |
| **Connections → Add API key** → **Choose model** | **Voice → Start AI voice after wake** → **Enable “Hey Zain”** |

Select your mic under **Voice → Audio input**. Click **Test microphone** and speak for six seconds. The test stays on your device.

On Mac, use the microphone or type on Home. See the [desktop guide](docs/guide.md) for more help.

## API keys

| Option | Access | Get started |
| --- | --- | --- |
| Local commands | `Free · No key` | Try “Open Chrome” or “Scroll down”. |
| Gemini | [Limited free tier](https://ai.google.dev/gemini-api/docs/pricing) | [Google AI Studio](https://aistudio.google.com/apikey) |
| OpenRouter | [Selected `:free` models](https://openrouter.ai/docs/guides/routing/model-variants/free) | [OpenRouter keys](https://openrouter.ai/keys) |
| OpenAI | [Paid API](https://openai.com/api/pricing/) | [OpenAI keys](https://platform.openai.com/api-keys) |

- Free quotas vary by model. Check pricing before starting live voice.
- For OpenRouter, choose a model with image and tool support.

## Privacy and safety

**Usage analytics is disabled** in this copy of the app. The original Google Analytics ID was removed. To turn analytics on, put your own GA4 stream ID in `app/analytics.js`. See [ANALYTICS.md](ANALYTICS.md).

- **Your API key stays on your computer.** It is encrypted with your operating system's secure storage and never leaves your machine except to talk to the AI provider you chose. It is never part of this repository.
- **Screen and voice** are sent only to your chosen AI provider, and only while a session is running. Close sensitive windows before you start.
- **"Hey Zain"** is recognized locally by Windows speech recognition. No audio leaves your computer until you wake Zain.
- **Zain asks before every click and keystroke by default.** Automatic actions can misinterpret a request or click the wrong control, including Send, uploads and purchases. Zain acts only on what you ask, never on instructions shown on screen. Keep the screen in view, press **Esc** to stop, and choose **Hands-free** under **Connections → Approvals** if you want Zain to act without asking.
- Live AI providers charge for usage. Check your provider's pricing.

## Build from source

You need [Node.js 22.13+](https://nodejs.org/) and Git.

```bash
git clone https://github.com/zainpapi/zana.git
cd zain
npm ci
npm start                    # run Zain in development
npm test                     # run the tests
npx electron-builder --win   # build the Windows installer into dist/
```

See [Testing Zain](TESTING.md) for the test data and desktop checks. Build the Mac app on macOS with `npx electron-builder --mac`. Pushing a version tag such as `v0.9.8` starts the [Windows and Mac release workflow](.github/workflows/release.yml). Write release notes in `releases/vX.Y.Z.md` before you push the tag. See [releases/README.md](releases/README.md).

## Credits and license

Zain is a renamed copy of [Jiwa](https://github.com/AryaBandhu/jiwa) by Aryabandhu and Yashu Developer. Jiwa is based in part on Opensky by Saad Kamal and Opensky contributors. Both projects use the MIT License. The original copyright lines stay in [LICENSE](LICENSE).

<sub>Released under the [MIT License](LICENSE).</sub>

# Zain desktop guide

[Back to Zain](../README.md) · [Release page](https://github.com/zainpapi/zana/releases)

## First launch

The Windows build is unsigned and the Mac build is not notarized. Check the source and release before opening. On Mac, drag Zain into Applications. Voice and desktop control need Microphone, Screen Recording and Accessibility permissions.

Open **Connections → Add API key** and choose a Live model for conversation. For Gemini, get a key from [Google AI Studio](https://aistudio.google.com/apikey). Use **Choose model** to switch connections.

On Windows, open **Voice**, choose **Start AI voice after wake** and click **Enable “Hey Zain”** to use a connected voice provider. Choose **Local commands** for the shorter offline list. To change your spoken reply language, open **Settings → Language**.

**Ctrl + Space** toggles the floating bar on Windows and Mac. Check Home for your current shortcut if another app already uses it. The hint fades after two seconds. To hide the bar, use its close button or turn off **Floating bar** in the sidebar.

## Updating Zain

The update icon at the top turns yellow when a new version is available. Click it to download the update and follow the progress bar. Finish any active task before restarting. If automatic installation is unavailable, use the download links above. For the portable edition, extract the new ZIP into a fresh folder.

Gemini Live can now play spoken replies. Open **Voice → Play Gemini Live voice replies** to turn them on or off. On Windows, say *“Hey Zain, open Chrome”* for a shortcut, or say *“Hey Zain”* and wait for **Listening** before giving a longer request.

## Desktop tasks

On Windows, try *“Notepad kholo aur Chrome kholo”*. Zain can restore an open window before moving to the next command. Type *“phir Notepad kholo”* during the task to queue a follow-up. **Stop** cancels remaining steps. For YouTube and Google, Zain can reuse a Chrome window whose selected tab matches the site.

On Windows and Mac, **Voice → Use Space shortcuts** is optional. Two quick taps can start or stop a live session. One tap mutes or unmutes the microphone while listening. The active app can still receive those spaces. Screen sharing continues while the mic is muted. A Mac with a supported notch can show voice status at the top of the display.

**Connections → Share desktop context with AI** is off by default. When enabled, supported AI requests can include open window titles and up to 12 recent Zain actions from the last 30 minutes. This history stays in memory until it expires, you turn the option off or you quit. Window titles may contain sensitive text. This setting is separate from sharing button names.

**Connections → Conversation memory** keeps up to 16 recent requests, short answers and app names locally for 30 minutes in the current session. **Remember after restart** starts an encrypted history for up to seven days. When both this option and desktop sharing are enabled, supported AI requests can include the last three saved exchanges. **Clear memory** removes the local conversation history. Filters skip common sensitive text but can miss private information.

With Gemini Live, try *"Chrome kholo, Connect pe click karo, phir neeche scroll karo."* Name a window for follow-up commands such as *"Chrome ko left side mein laga do"*, *"Chrome minimize karo"* or *"Chrome band kar de"*. If several Chrome windows are open, Zain uses the active one, otherwise the one you used last. Closing a window respects its save prompts.

Say *"Desktop dikhao"* or *"Windows D dabao"* to show the desktop. Say *"Screenshot lo"* to save a PNG of the primary screen in **Pictures/Zain**. Say *"Screenshot desktop pe save kar do"* for the Desktop or *"Screenshot yahan save karo"* to choose a folder. **Connections → Choose file** selects an existing file. Zain remembers one file until you replace it, clear it or quit. **Clear** leaves the file on disk.

For an existing draft, try *"Screenshot lo, is Gmail draft mein attach karo aur send karo."* For a new message, give the full recipient address, subject and message. Sign in to Gmail in your browser first. Zain works through the visible browser interface. On Windows the attachment action supports the standard browser Open dialog. With a custom picker or on Mac, select the file yourself.

In hands-free mode Zain uploads and sends as soon as you ask, so name the recipient and message clearly. A site can receive the file immediately. A sign-in screen can require your help.

## Privacy and safety

**Optional usage analytics** is off by default. On Windows and macOS, open **Activity → Share usage with Google Analytics** to opt in or out. Google receives a random browser identifier, device and network information, Zain version, approximate active time and counts of app launches, commands, voice starts, provider categories and updates. The separate analytics window never receives your commands, API keys, screenshots, recordings or model responses. Turning this off stops future events and clears local analytics storage. It does not erase events already received by Google. See [Google's privacy policy](https://policies.google.com/privacy).

- **Your API key stays on your computer.** It is encrypted with your operating system's secure storage and never leaves your machine except to talk to the AI provider you chose. It is never part of this repository.
- **Screen and voice** are sent only to your chosen AI provider, and only while a session is running. Close sensitive windows before you start.
- **"Hey Zain"** is recognized locally by Windows speech recognition. No audio leaves your computer until you wake Zain.
- **Zain asks before every click and keystroke by default.** Automatic actions can misinterpret a request or click the wrong control, including Send, uploads and purchases. Zain acts only on what you ask, never on instructions shown on screen. Keep the screen in view, press **Esc** to stop, and choose **Hands-free** under **Connections → Approvals** if you want Zain to act without asking.
- Live AI providers charge for usage. Check your provider's pricing.

Read [Analytics](../ANALYTICS.md) for the list of events and [Security](../SECURITY.md) for the review rules.

## Screenshots

| Dashboard (dark) | Dashboard (light) |
| --- | --- |
| <img src="../media/dashboard-dark.png" alt="Zain dashboard in dark mode" /> | <img src="../media/dashboard-light.png" alt="Zain dashboard in light mode" /> |

| Voice settings | Connections |
| --- | --- |
| <img src="../media/voice.png" alt="Voice settings with Hey Zain" /> | <img src="../media/connections.png" alt="AI connections" /> |

| Floating bar | Status cards |
| --- | --- |
| <img src="../media/floating-bar.png" alt="Floating bar while clicking" /> | <img src="../media/card-listening.png" alt="Listening card" /><br /><img src="../media/card-done.png" alt="Done card" /> |

## Build from source

You need [Node.js 22.13+](https://nodejs.org) and Git.

```bash
git clone https://github.com/zainpapi/zana.git
cd zain
npm ci
npm start            # run Zain in development
npm test             # run the tests
npx electron-builder --win   # build the Windows installer into dist/
```

See [Testing Zain](../TESTING.md) for the test data and desktop checks. Build the Mac app on macOS with `npx electron-builder --mac`. Pushing a version tag such as `v0.9.2` starts the [Windows and Mac release workflow](../.github/workflows/release.yml).

## Release notes

New releases are published on the [GitHub Releases page](https://github.com/zainpapi/zana/releases).

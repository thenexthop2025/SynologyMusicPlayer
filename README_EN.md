# Synology Music Player

English | [中文](README.md)

## Preface

Synology’s built-in Audio Station does not provide a desktop application and can only be accessed through a browser. However, since I usually play music on my computer, having to open the browser every time is quite inconvenient and results in a poor user experience. This was the main motivation for developing this application — to provide a simpler and more streamlined way to use it.

## Screenshots

<img src="images/main-interface_en.png" alt="Main Interface" width="600" style="border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">

*Main Interface - Clean login and settings interface*

<img src="images/play-interface_en.png" alt="Play Interface" width="600" style="border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">

*Play Interface - native Audio Station Dashboard*

<img src="images/system-tray_en.png" alt="System Tray" width="200" style="border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">

*System Tray Menu - Quick playback controls*

<img src="images/settings-panel_en.png" alt="Settings Panel" width="300" style="border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">

*Settings Panel - Personalized configuration options*

## Project Overview

A cross-platform desktop wrapper for Synology Music Player, built with Electron + React. The app preserves native web functionality while adding Electron layer features: system tray shortcuts, global media keys, desktop notifications, session persistence, and more.

## Key Features

- ✅ Support for password + 2FA login, with sessions and credentials stored in Electron Store and system keychain respectively.
- ✅ React top shell provides login, logout, and settings panel, with Synology official page embedded as BrowserView.
- ✅ Player controls (play/pause/previous/next/seek) guaranteed through both API and injection script dual paths for reliability.
- ✅ Support for system tray menu (macOS menu bar / Win/Linux system tray) and global media keys, with notifications pushed on track changes.
- ✅ Settings: NAS address, language (Chinese/English + follow system), notification toggle, media keys, startup behavior, SSL ignore policy, all take effect in real-time.
- ✅ Automatic session recovery, background token refresh, and login state persistence; supports forced reload of Music Player page.
- ✅ Credentials stored in the system keychain when available, with a per-account encrypted fallback store to keep auto-login working even when Keychain/Keystore access is unavailable.

## Directory Structure

| Directory/File | Description |
| --- | --- |
| `src/main` | Electron main process (window hosting, Tray, menu, IPC, Synology API client) |
| `src/main/preload.ts` | Secure IPC interface exposed to Renderer |
| `src/renderer` | React login shell and settings panel |
| `src/shared` | IPC channel constants and TypeScript type definitions |
| `electron/vite.*.config.ts` | Vite configuration for main process / preload / renderer process |
| `assets/` | App icons and login background |

## Development & Build

Install dependencies and start development environment:

```bash
npm install
npm run dev
```

The above command will simultaneously watch the renderer process, preload script, and main process, and automatically launch Electron when the port is ready. Build artifacts:

```bash
npm run build      # Generate dist/main, dist/preload, dist/renderer
npm run typecheck  # TypeScript static checking
```

To generate installable packages, further configure and run `electron-builder`.

## Usage Flow

1. Launch app → Enter NAS address, username, password (optional OTP).
2. For self-signed certificate NAS, check "Ignore certificate errors", system will automatically allow local network segments.
3. After successful login, Synology native interface is displayed, with React navigation at the top still accessible for settings or logout.
4. System tray / menu bar can control playback, track switching, show window or exit; media keys trigger the same commands.
5. Receive playback notifications (can be disabled in settings), support automatic session recovery and scheduled auto-logout.

## Pre-Release Checklist

- `npm run build` and `npm run typecheck` pass.
- Verify minimization → Dock/tray icon display; language switching syncs to menu and tray.
- Test login, auto-recovery, media keys, notifications, settings toggles.
- For additional platform integration (lyrics, AirPlay, Linux auto-start, etc.), extend in `src/main` and expose to frontend via IPC.

## Author

Albert - [GitHub](https://github.com/thenexthop2025)

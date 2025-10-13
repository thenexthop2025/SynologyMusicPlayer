# Synology Music Player

[English](README_EN.md) | 中文


## 写在前面的话
群晖自带的Audio Station并不提供桌面端的应用，需要通过浏览器访问，但大多数时候我都在电脑端播放音乐，每次打开浏览器非常不方便，用户体验欠佳。这也是本应用开发的初衷，希望能提供更简洁的使用体验。

## 应用截图

<img src="images/main-interface.png" alt="登陆界面" width="600" style="border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">

*应用主界面 - 简洁的登录界面*

<img src="images/play-interface.png" alt="播放界面" width="600" style="border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">

*播放器主界面 - 原生Audio Station界面*

<img src="images/system-tray.png" alt="系统托盘" width="200" style="border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">

*系统托盘菜单 - 快速控制播放*

<img src="images/settings-panel.png" alt="设置面板" width="300" style="border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">

*设置面板 - 个性化配置选项*

## 项目介绍

Synology Music Player 的跨平台桌面封装，基于 Electron + React。应用保留原生网页功能，同时补上 Electron 层特性：托盘快捷操作、全局媒体键、桌面通知、会话持久化等。

## 功能亮点

- ✅ 支持密码 + 二次验证码登录，会话和凭据分别存入 Electron Store 与系统钥匙串。
- ✅ React 顶部外壳提供登录、登出、设置面板，Synology 官方页面作为 BrowserView 嵌入。
- ✅ 播放器控制（播放/暂停/上一首/下一首/Seek）通过 API 与或注入脚本双路径保证可靠性。
- ✅ 支持托盘菜单（macOS 菜单栏 / Win/Linux 系统托盘）与全局媒体键，通知随曲目切换而推送。
- ✅ 设置项：NAS 地址、语言（中/英+跟随系统）、通知开关、媒体键、启动行为、SSL 忽略策略等都可实时生效。
- ✅ 自动尝试恢复上次会话并保持登录状态，后台刷新登录态；支持强制重新加载 Music Player 页面。
- ✅ 凭据优先写入系统钥匙串，若不可用则按账号生成加密备份，确保自动登录稳定可靠。

## 目录结构

| 目录/文件 | 说明 |
| --- | --- |
| `src/main` | Electron 主进程（窗口托管、Tray、菜单、IPC、Synology API 客户端） |
| `src/main/preload.ts` | 安全暴露给 Renderer 的 IPC 接口 |
| `src/renderer` | React 登录壳层及设置面板 |
| `src/shared` | IPC 通道常量与 TypeScript 类型定义 |
| `electron/vite.*.config.ts` | 主进程 / 预加载 / 渲染进程的 Vite 配置 |
| `assets/` | 应用图标与登录背景 |

## 开发 & 打包

安装依赖并启动开发环境：

```bash
npm install
npm run dev
```

上述命令会同时 Watch 渲染进程、预加载脚本和主进程，并在端口就绪后自动启动 Electron。产物构建：

```bash
npm run build      # 生成 dist/main、dist/preload、dist/renderer
npm run typecheck  # TypeScript 静态检查
```

如需生成可安装包，可进一步配置并运行 `electron-builder`。

## 使用流程

1. 启动应用 → 输入 NAS 地址、账号、密码（可选 OTP）。
2. 针对自签证书 NAS 勾选“忽略证书错误”，系统会为本地网段自动放行。
3. 登录成功后显示 Synology 原生界面，顶部 React 导航仍可呼出设置或登出。
4. 托盘 / 菜单栏中可控制播放、切曲、显示窗口或退出；媒体键会触发相同命令。
5. 接收播放通知（可在设置中关闭），支持自动恢复会话和定时自动登出。

## 发布前检查清单

- `npm run build` 与 `npm run typecheck` 通过。
- 验证最小化 → Dock/托盘图标是否显示；语言切换同步到菜单和托盘。
- 走一遍登录、自动恢复、媒体键、通知、设置开关。
- 如需更多平台集成（歌词、AirPlay、Linux 自启动等），可在 `src/main` 中扩展并通过 IPC 暴露给前端。

## 作者

Albert - [GitHub](https://github.com/thenexthop2025)

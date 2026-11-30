# Dayline · 日程计划

<p align="center">
  <img src="docs/screenshot.png" alt="Dayline · 日视图" width="100%">
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2563EB.svg" alt="License: MIT"/></a>
  <img src="https://img.shields.io/badge/electron-45-47848F.svg" alt="Electron 45"/>
  <img src="https://img.shields.io/badge/platform-Windows-0078D4.svg" alt="Platform: Windows"/>
  <img src="https://img.shields.io/badge/dependencies-0%20runtime-10B981.svg" alt="Zero runtime dependencies"/>
</p>

> **Dayline**（day + timeline）是一个**本地优先**的桌面日程应用：按小时铺开的时间轴、日/周/统计三种视图、重复计划与子任务、到点系统提醒。数据只存在你自己的电脑里——不联网、不上传、不需要账号。

[English](#english) · [功能](#功能) · [快速开始](#快速开始) · [打包](#打包成-exe) · [数据在哪](#你的数据存在哪) · [参与贡献](#参与贡献)

---

## 功能

**时间轴是核心**

- 一天按小时铺开（06:00–24:00），计划就是一条可以拖动的色块
- 点时间轴空白处直接新建；拖动色块改开始时间（15 分钟吸附）；拖色块底边改时长；点一下打开编辑
- 已过时间但没完成的计划自动标为逾期，红色分隔线标出「现在」
- 支持跨时间段并行显示（同一时段的计划并排，不互相遮挡）

**计划本身**

- 分类：工作 / 学习 / 生活 / 健康 / 其他，颜色一眼可辨
- 优先级、备注、子任务（拆小一点更容易开始）
- 重复规则：每天 / 每个工作日 / 每周同一天 / 每月同一号，保存时自动铺到未来 8 周
- 全天计划（不占用时间轴的一段）

**三种视图**

| 视图 | 你能看到什么 |
| --- | --- |
| 日 | 时间轴、逾期高亮、待办/已完成筛选、搜索 |
| 周 | 一屏看七天，点列头进当天，点「＋」直接在那天新建，一键复制本周计划 |
| 统计 | 近 7 天完成率、每日完成柱状图、各分类投入时长、连续打卡天数 |

<p align="center">
  <img src="docs/screenshot-week.png" alt="周视图" width="100%">
</p>

**桌面端该有的**

- 到点系统通知（走 Windows 原生通知，`main.js` 里已设置 `AppUserModelID`）
- 记住窗口位置和大小；单实例运行，重复打开会聚焦已有窗口
- 导出 / 导入 JSON 备份，换设备前先导出
- 快捷键：`N` 新建、`←` `→` 换日（周视图换周）、`Esc` 关闭弹窗

**重要日子**：侧栏常驻倒计时（跨年、春节），按天刷新。

---

## 技术栈

技术选型刻意保守，整个前端就是**一个 HTML 文件**：

- **Electron 45** 提供窗口与系统通知，`main.js` 约 100 行
- **原生 HTML + CSS + JavaScript**，无框架、无打包器、无运行时依赖
- 数据存 `localStorage`，没有数据库也没有后端
- 开发依赖只有 `electron` 和 `@electron/packager` 两个

好处是：`app/index.html` 可以直接用浏览器打开调试，改完刷新就能看效果，不用等编译。

```text
.
├── app/
│   └── index.html        # 全部界面与逻辑（CSS + JS 内联，约 1600 行）
├── build/
│   └── icon.ico          # 应用与安装包图标
├── docs/
│   ├── screenshot.png    # README 配图：日视图
│   └── screenshot-week.png
├── .github/workflows/
│   └── build.yml         # 打 tag 自动构建 Windows 产物
├── main.js               # Electron 主进程：窗口、单实例、状态记忆
├── package.json
├── LICENSE
└── CONTRIBUTING.md
```

---

## 快速开始

需要 Node.js 18 及以上。

```bash
git clone https://github.com/<你的用户名>/dayline.git
cd dayline
npm install
npm start
```

首次启动会写入一组示例计划（今天的几件事），可以直接删掉换成自己的。

### 不打 Electron，只看界面

`app/index.html` 是自包含的，双击用浏览器打开即可预览全部界面；只是没有系统通知（浏览器通知需要额外授权）。

---

## 打包成 exe

```bash
npm run dist
```

产物在 `dist/日程计划-win32-x64/日程计划.exe`，是一个免安装的绿色目录，整个文件夹拷走就能用。

打 tag 推送后，GitHub Actions 会在 `windows-latest` 上自动构建并上传产物到 Release，见 `.github/workflows/build.yml`。

---

## 你的数据存在哪

| 内容 | 位置 |
| --- | --- |
| 计划数据 | `%APPDATA%\日程计划\Local Storage\` |
| 窗口位置 / 大小 | `%APPDATA%\日程计划\window-state.json` |

**这是纯本地存储**：没有账号、没有同步、没有任何网络请求。想换设备或备份，用侧栏的「导出备份」存一个 JSON 文件，到新机器上「导入」恢复。

---

## 已知限制

- **只在 Windows 上验证过**。`npm run dist` 的打包脚本是 Windows 专用参数；macOS / Linux 需要自己改 `--platform`，通知和图标也要换
- **「重要日子」的日期是硬编码的**（`app/index.html` 里 `IMPORTANT_DAYS` 附近），跨年后需要手动改；欢迎 PR 做成可配置
- 重复计划保存时会一次性铺开未来 8 周，之后修改单条不会回溯影响其他实例
- 没有云同步，也不打算加——本地优先是这个项目的取舍

---

## 参与贡献

Issue 和 PR 都欢迎。改动前请先看一眼 [CONTRIBUTING.md](CONTRIBUTING.md)，那里写了目录约定和提交规范。

如果这个工具帮你把一天安排明白了，点个 ⭐ 就够了。

---

## License

[MIT](LICENSE) © 2026 李青山

<a id="english"></a>

## English

**Dayline** is a local-first daily planner for the desktop, built with Electron and a single self-contained HTML file.

It gives you an hour-by-hour timeline you can drag plans around on, day/week/statistics views, repeating plans with subtasks, native reminders when something is due, and JSON export/import for backup. Plans live in `localStorage` on your own machine — no account, no sync, no network calls, no telemetry.

```bash
npm install && npm start        # run from source
npm run dist                    # build a portable Windows app
```

MIT licensed. Contributions welcome.

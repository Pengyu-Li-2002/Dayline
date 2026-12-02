<div align="center">

# 日程计划 · Planner

**一款离线可用的时间轴计划表 —— 拖一拖，把一天安排明白。**

![License](https://img.shields.io/badge/license-MIT-yellow.svg)
![Platform](https://img.shields.io/badge/platform-Windows%2010%2F11%20x64-0078D6)
![Electron](https://img.shields.io/badge/Electron-45-47848F)
![Version](https://img.shields.io/badge/version-1.2.0-4f63f6)

</div>

## 这是什么

日程计划是一个 Windows 桌面端的**时间轴式计划表**。它不追求"任务管理"的复杂度，只解决一件事：把一天 24 小时画成一条时间轴，你把事情摆上去，就知道今天到底排得下多少。

- **纯本地**：所有数据存在本机 localStorage，不上传、不注册、不联网（详见[数据与隐私](#数据与隐私)）。
- **零依赖**：解压即用，不需要安装 .NET、Node.js 或任何运行时。
- **单文件界面**：整个 UI 就是一个 `app/index.html`，没有构建步骤，改完刷新即可看到效果。

## 功能

### 时间轴

- 按小时刻度铺开一天，计划块按住即可上下拖动，拖底边改时长（15 分钟一档）
- 空白处双击，直接在那一刻新建计划
- `←` `→` 切换日期（周视图按周翻页），`N` 新建，`Esc` 关闭编辑弹窗
- 删除后 7 秒内可撤销

### 计划本身

| 能力 | 说明 |
| --- | --- |
| 重复 | 每天 / 工作日 / 每周 / 每月，自动向后铺 8 周 |
| 子任务 | 一条计划拆成若干步骤，勾选记录进度，计划块显示 `1/3` 角标 |
| 优先级 | 高 / 中 / 低，配色区分 |
| 分类 | 工作 / 学习 / 生活 / 健康 / 其他，侧栏可按分类筛选 |
| 提醒 | 计划开始时弹 Windows 系统通知 |
| 顺延 | 过期待办一键挪到今天，可撤销 |
| 备份 | 导出 / 导入 JSON，换电脑时整体还原 |

### 统计

切到「统计」看最近 7 天：完成率、完成数、未完成数、连续完成天数、每日柱状图、时间在不同分类上的分布，外加一句自动小结。

### 窗口

记住上次的大小与位置；越界时自动回落到默认尺寸；单实例运行，重复打开会激活已有窗口。

## 下载与使用

到 [Releases](../../releases) 下载 `日程计划-v1.2.0-win32-x64.zip`，解压后双击 `日程计划.exe` 即可。

想放桌面的话：右键 `日程计划.exe` → 发送到 → 桌面快捷方式。

> 首次启动会在 `%APPDATA%\日程计划\` 下创建数据目录。卸载直接把整个文件夹删掉，不留残留。

## 开发

需要 Node.js 18+。

```bash
npm install      # 安装 Electron 与打包工具
npm start        # 以开发模式启动
```

界面代码在 `app/index.html`，直接改就行；`main.js` 只负责窗口、单实例、菜单和通知标识，业务逻辑全在页面里。

### 打包

```bash
npm run pack     # 生成 dist/日程计划-win32-x64/
npm run release  # 生成并压缩成可分发的 zip
```

打包用 [@electron/packager](https://github.com/electron/packager)，输出免安装的绿色目录版本；`build/icon.ico` 是应用图标，替换后重新打包即可生效。

## 项目结构

```
planner-app/
├── main.js                      # Electron 主进程：窗口、单实例、状态持久化
├── app/
│   └── index.html               # 全部界面与业务逻辑（HTML + CSS + JS 单文件）
├── build/
│   └── icon.ico                 # 应用图标
├── scripts/
│   └── post-pack.js             # 打包收尾：把使用说明复制到 exe 旁边
├── docs/
│   └── screenshots/             # README 用截图
├── .github/workflows/build.yml  # 打 tag 自动构建并发布 Release
├── 使用说明.txt                 # 面向普通用户的说明，随包分发
├── README.md / CHANGELOG.md / CONTRIBUTING.md / LICENSE
└── package.json
```

## 数据与隐私

- 计划数据存放在 Electron 的 localStorage，即 `%APPDATA%\日程计划\Local Storage`。
- 应用**不上传、不统计、不采集**任何数据，没有账号体系，没有服务端。
- 页面已通过 CSP 关闭 `connect-src`，即使代码里被人塞了 `fetch` 也发不出去；主进程同时拦截站外跳转。
- 界面字体优先尝试从 CDN 加载 Noto Sans SC，加载失败会自动回退到系统的微软雅黑，不影响使用；如果你需要完全零网络请求，删掉 `app/index.html` 里那一行 `<link rel="stylesheet" href="https://miaoda.feishu.cn/...">` 即可。
- 唯一的对外能力是 Windows 系统通知（提醒），走的是本机 API。

## 已知限制

- 只提供 Windows x64 构建，Linux / macOS 需自行 `npx electron-packager` 打包。
- 数据存在 localStorage，未做加密；导出 JSON 时请自行保管文件。
- 未签名，首次运行 Windows SmartScreen 可能提示"未知发布者"，选择"仍要运行"即可。

## 路线图

- [ ] 内置字体，彻底去掉外部请求
- [ ] 日 / 周视图的打印与图片导出
- [ ] 数据改存 JSON 文件，便于版本管理与同步
- [ ] 深色模式

## 贡献

欢迎 Issue 和 PR，提交前请看一眼 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可证

[MIT](LICENSE) © 2026 李青山

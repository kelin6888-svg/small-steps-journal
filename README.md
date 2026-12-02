# 小步手记——安顿思绪，专注当下

*Small Steps Journal — Clear Your Mind, Find Your Focus*

一个可在手机和电脑上安装的个人练习与专注工具。手记、担忧、便利贴和草稿保存在当前浏览器，可以用 JSON 备份迁移到另一台设备。

[打开网页版](https://small-steps-journal-d126.cleverprimrose8.chatgpt.site/)

## 功能

| 功能 | 用法 |
| --- | --- |
| 担忧时间 | 先记下担忧，稍后用四个问题判断现实依据、可行的小行动以及哪些不确定性可以暂时接受。 |
| 尝试手记 | 用六个问题回顾成果和尝试，可任选题目填写。 |
| 不完美开始 | 写下三分钟内选定的小任务，启动二十分钟计时，卡住时可留一条记录。 |
| 生活留白 | 记下一件为了休息或享受而做的小事。 |
| 番茄钟 | 支持 25 分钟专注、5 分钟短休和 15 分钟长休。开始专注后可在大字时钟里暂停或继续。 |
| 想法便利贴 | 随手写、编辑和删除念头。 |
| 历史与备份 | 查看历史记录，导出完整备份或导入到另一台设备。 |

## 截图

### 桌面首页

![桌面首页，包含番茄钟、练习入口和便利贴](screenshots/desktop.png)

### 手机版

<img src="screenshots/mobile.png" alt="手机版首页" width="320">

### 专注大钟

![深蓝背景上的专注大字倒计时](screenshots/focus.png)

## 安装和本地运行

- **安卓 Chrome**：打开网页版，在浏览器菜单里选择「安装」或「添加到主屏幕」。
- **Windows Edge**：打开网页版，在浏览器菜单的「应用」里选择「将此站点安装为应用」。安装后可在 `edge://apps` 固定到任务栏。
- **本地预览**：下载仓库并打开 `index.html`。浏览器安装和 Service Worker 需要符合浏览器要求的网页地址。部署时将首页、清单、图标和 Service Worker 放在同一目录。

番茄钟计时代码参考并改编自 [dacheson/pomodoro-timer](https://github.com/dacheson/pomodoro-timer)，便利贴部分参考并改编自 [Stickies](https://github.com/jeremehancock/Stickies)。对应 MIT 许可声明保留在网页源码。

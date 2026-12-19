# FluxSwift

在网盘网页中勾选文件，交给本机的 [FluxDown](https://fluxdown.com/zh/) 选择保存目录并下载。支持 macOS 和 Windows，使用同一份用户脚本。

**[安装 FluxSwift](https://raw.githubusercontent.com/lesir831/FluxSwift/dev/FluxSwift.user.js)**　·　[查看源码](./FluxSwift.user.js)　·　[自动化检查](https://github.com/lesir831/FluxSwift/actions/workflows/check.yml)

## 第一次使用

1. 在浏览器安装 [Tampermonkey](https://www.tampermonkey.net/)，允许它执行用户脚本。已安装 LinkSwift 时先停用旧脚本，避免出现两个助手。两者的设置独立保存。
2. 点击上方安装链接。打开 FluxDown，在「设置 → API 服务」开启「浏览器脚本接管」。要在下载前选择目录，请在下载设置中关闭「免打扰下载」。
3. 刷新已登录的网盘页面，勾选文件，打开 **下载助手 → FluxDown 下载**。点击「推送至 FluxDown」或「全部推送至 FluxDown」，在桌面端确认文件和目录。显示「已推送」仅表示客户端已受理。
4. 在「下载助手 → 助手设置」中可逐项隐藏 API、cURL、Aria2、比特彗星、ABDM，以及 API 面板中的 IDM。点击「隐藏其他下载器」可一次收起其他下载入口，点击「全部显示」可恢复。菜单开关会自动保存。

API 下载面板也保留了 FluxDown 按钮。批量推送逐个传送名称和大小，重试时跳过当前弹窗里已受理的文件。如果取消了桌面端确认或链接过期，请重新获取链接。

## 仅 FluxDown 下载模式

在「下载助手 → 助手设置」勾选 **仅 FluxDown 下载模式**。开关默认关闭，勾选后立即生效，原来的按钮变成 **FluxDown下载**，不再展开菜单。

- 选一个文件，点击按钮直接获取链接并唤起 FluxDown，保留桌面端的目录确认窗口。
- 选多个文件，先显示文件名和大小。点击某一行的「获取并下载」才会获取该文件的链接。也可主动点击「全部推送至 FluxDown」逐个发送。混选时跳过文件夹。
- 开启后，**只能通过浏览器工具栏的油猴图标 → FluxSwift → ⚙️ 设置** 打开设置。在网盘页面关闭这个开关即可恢复之前的菜单和勾选项。

「隐藏其他下载器」只调整菜单显示，仍保留「下载助手」下拉菜单和网页设置入口。

## 支持的网盘

| 网盘 | 入口 |
| --- | --- |
| 百度网盘 | 个人网盘及上游可解析的分享页面，按提示完成账号授权 |
| 阿里云盘、移动云盘、迅雷云盘 | 个人网盘，分享文件需先保存到自己的网盘 |
| 天翼云盘 | 网盘文件列表、文件详情 |
| 光鸭云盘、夸克网盘、UC 网盘、123 云盘 | 个人网盘及上游可解析的分享页面 |

沿用 LinkSwift 的取链流程和账号权限。文件夹请进入后选择具体文件。网站改版、登录状态、流量配额和链接有效期均会影响下载。

## 本机连接

- 默认只访问本机 127.0.0.1 的 17800 端口。改过端口或设置了访问令牌时，在「助手设置 → 本机 FluxDown」填写后点击「保存连接」。令牌由脚本管理器本地保存，不要分享。
- 推送先用 `GET /ping` 核对应用名，再通过 `POST /download` 发送直链和必要的网盘请求头。夸克、UC 需要传递登录 Cookie，百度链接可能包含授权信息。请勿公开完整直链、请求头或含凭据的日志。
- 使用 [FluxDown 官方接管接口](https://fluxdown.com/docs/zh/api/overview/)，无需打开局域网访问、任意网页跨域或管理 API，也无需注册额外的 Native Messaging 主机。独立的 Aria2 菜单仍然使用直接建任务的 JSON-RPC。
- 连接失败时确认桌面端正在运行、端口一致、脚本接管已开启。若提示未收到回执，先查看桌面端是否已出现任务，避免重复提交。

## 开发与测试

直接编辑 `FluxSwift.user.js`，无需打包。使用 Node.js 24 执行 `npm ci --ignore-scripts` 和 `npm run check`。测试在模拟页面中运行九个网盘的菜单、取链处理和推送逻辑，不使用真实账号或下载服务。真实文件请在目标平台另行验证。

## 来源与许可

基于 [hmjz100/LinkSwift 1.1.4](https://github.com/hmjz100/LinkSwift/tree/4478b1c5666cfee076cfe80a84c5dd8c811ba1e8)，原作者油小猴、hmjz100。独立菜单参考 [Jun081010/flux-cloud-extend](https://github.com/Jun081010/flux-cloud-extend)。FluxSwift 为独立维护的非官方项目，改动包括本机接管、下载菜单、设置和测试。按 [AGPL-3.0-or-later](LICENSE) 分发。

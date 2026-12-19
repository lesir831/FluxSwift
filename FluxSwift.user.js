// ==UserScript==
// @name              FluxSwift
// @namespace         https://github.com/lesir831/FluxSwift
// @version           1.1.0
// @author            lesir831, hmjz100, 油小猴
// @icon              data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCI+PHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iMTYiIGZpbGw9IiMxNzVjZDMiLz48cGF0aCBkPSJNMTUgMTdoMzVsLTYgOEgxNXptMCAxNGgxOGwtNiA4SDE1em0yMy0ydjEzbC02LTUtNCA1IDEzIDExIDEzLTExLTQtNS02IDVWMjl6IiBmaWxsPSIjZmZmIi8+PC9zdmc+
// @description       支持九个网盘的 FluxDown 下载助手，在桌面端确认保存目录，按需显示其他下载器。
// @description:en    Send files from nine cloud drives to FluxDown for desktop confirmation. Customize the download menu.
// @copyright         © 2022 hmjz100
// @license           AGPL-3.0-or-later
// @source            https://github.com/lesir831/FluxSwift
// @homepageURL       https://github.com/lesir831/FluxSwift
// @supportURL        https://github.com/lesir831/FluxSwift/issues
// @downloadURL       https://raw.githubusercontent.com/lesir831/FluxSwift/dev/FluxSwift.user.js
// @updateURL         https://raw.githubusercontent.com/lesir831/FluxSwift/dev/FluxSwift.user.js
// @require           https://unpkg.com/jquery@3.6.0/dist/jquery.min.js
// @require           https://unpkg.com/sweetalert2@11.4.8/dist/sweetalert2.min.js
// @resource SwalLigt https://unpkg.com/sweetalert2@11.4.8/dist/sweetalert2.min.css
// @resource SwalDark https://unpkg.com/@sweetalert2/theme-dark@5.0.26/dark.min.css
// @require           https://unpkg.com/js-md5@0.7.3/build/md5.min.js
// @run-at            document-start
// @match             *://pan.baidu.com/disk/home*
// @match             *://yun.baidu.com/disk/home*
// @match             *://pan.baidu.com/disk/timeline*
// @match             *://yun.baidu.com/disk/timeline*
// @match             *://pan.baidu.com/disk/main*
// @match             *://yun.baidu.com/disk/main*
// @match             *://pan.baidu.com/youth/pan/main*
// @match             *://yun.baidu.com/youth/pan/main*
// @match             *://pan.baidu.com/disk/base*
// @match             *://yun.baidu.com/disk/base*
// @match             *://pan.baidu.com/disk/timeline*
// @match             *://yun.baidu.com/disk/timeline*
// @match             *://pan.baidu.com/pfile/*
// @match             *://yun.baidu.com/pfile/*
// @match             *://pan.baidu.com/s/*
// @match             *://pan.baidu.com/aipan/*
// @match             *://yun.baidu.com/s/*
// @match             *://yun.baidu.com/aipan/*
// @match             *://pan.baidu.com/share/*
// @match             *://yun.baidu.com/share/*
// @match             *://pan.baidu.com/embed/*
// @match             *://yun.baidu.com/embed/*
// @match             *://openapi.baidu.com/*
// @match             *://www.aliyundrive.com/s/*
// @match             *://www.aliyundrive.com/drive*
// @match             *://www.alipan.com/s/*
// @match             *://www.alipan.com/drive*
// @match             *://yun.139.com/*
// @match             *://caiyun.139.com/*
// @match             *://cloud.189.cn/web/*
// @match             *://pan.xunlei.com/*
// @match             *://www.guangyapan.com/*
// @match             *://pan.quark.cn/*
// @match             *://drive.uc.cn/*
// @match             *://*.123pan.com/*
// @match             *://*.123pan.cn/*
// @match             *://*.123684.com/*
// @match             *://*.123865.com/*
// @match             *://*.123952.com/*
// @match             *://*.123912.com/*
// @connect           *
// @connect           localhost
// @connect           127.0.0.1
// @connect           baidu.com
// @connect           baidupcs.com
// @connect           aliyundrive.com
// @connect           aliyundrive.net
// @connect           alipan.com
// @connect           alicloudccp.com
// @connect           aliyundrive.cloud
// @connect           139.com
// @connect           cmecloud.cn
// @connect           189.cn
// @connect           xunlei.com
// @connect           guangyapan.com
// @connect           guangyacdn.com
// @connect           quark.cn
// @connect           uc.cn
// @connect           123pan.com
// @connect           123pan.cn
// @connect           123684.com
// @connect           123865.com
// @connect           123952.com
// @connect           123912.com
// @connect           cjjd19.com
// @grant             unsafeWindow
// @grant             window.close
// @grant             GM_xmlhttpRequest
// @grant             GM_setClipboard
// @grant             GM_setValue
// @grant             GM_getValue
// @grant             GM_deleteValue
// @grant             GM_openInTab
// @grant             GM_registerMenuCommand
// @grant             GM_getResourceText
// @compatible	      Chrome
// @compatible	      Edge
// @compatible	      Firefox
// @compatible	      Safari
// @compatible	      Opera
// @early-start
// ==/UserScript==

/**
 * FluxSwift 1.1.0 — modified 2026-12-20, AGPL-3.0-or-later.
 * Fork of hmjz100/LinkSwift dev 4478b1c, based on 油小猴's 网盘直链下载助手.
 * FluxDown menu inspired by https://github.com/Jun081010/flux-cloud-extend
 * Native handoff uses the cross-platform local HTTP service.
 */
(function fluxSwift($) {
	// 严格模式，确保代码安全执行，不越界
	"use strict";
	// unsafeWindow 检测，适用于 Via 这类无 unsafeWindow 的浏览器
	if (typeof (unsafeWindow) === "undefined") window.unsafeWindow = window;
	// 重复执行检测，适用于部分浏览器；出自 “Via 轻插件”，作者谷花泰
	const key = encodeURIComponent("FluxSwift:主代码"); if (window[key]) return; window[key] = true;

	// 全局参数
	const mount = idontknow("FluxSwift");
	const info = {
		author: GM_info.script?.author,
		name: GM_info.script?.name,
		version: (GM_info.script?.version || "1.1.0"),
		icon: GM_info.script?.icon,
		mhandler: GM_info.scriptHandler,
		mversion: GM_info.version,
	};
	const $doc = $(document);
	const temp = {
		mount: $(`.${mount}`),
		main: {},
		page: "",
		mode: [],
		files: [],
		glinks: [],
		color: "",
		request: {},
		downing: {},
		colored: false,
		swalDefault: {
			position: "center",
			heightAuto: false,
			scrollbarPadding: false,
			confirmButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"/></svg> 确认`,
			denyButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg> 拒绝`,
			cancelButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg> 取消`
		},
		terminalType: {
			wc: "Microsoft Windows 命令提示符",
			wp: "Microsoft Windows PowerShell",
			lt: "Linux 终端",
			ls: "Linux Shell",
			mt: "Apple MacOS 终端"
		}
	};

	/**
	 * SweetAlert2 的 Toast 指示框基础配置
	 * @author 油小猴
	 * @author hmjz100
	 * @description 创建一个全局通用的 Toast 指示框实例，支持自动关闭、鼠标悬停暂停、右上角弹出等特性。
	 *
	 * @type{Sweetalert2.Toast}
	 */
	const toast = Swal.mixin({
		toast: true,
		position: "top-end",
		showConfirmButton: false,
		timer: 5000,
		timerProgressBar: true,
		showCloseButton: true,
		didOpen(toast) {
			toast.addEventListener("mouseenter", () => {
				Swal.stopTimer();
			});
			toast.addEventListener("mouseleave", () => {
				Swal.resumeTimer();
			});
		}
	});

	/**
	 * 消息提示工具类
	 * @author 油小猴
	 * @description 提供统一的提示信息展示方法，基于 SweetAlert2 的 Toast 实现；
	 * 包含 success / error / warning / info / question 等类型。
	 */
	const message = {
		success(text) {
			toast.fire({ title: text, icon: "success" });
		},
		error(text) {
			toast.fire({ title: text, icon: "error" });
		},
		warning(text) {
			toast.fire({ title: text, icon: "warning" });
		},
		info(text) {
			toast.fire({ title: text, icon: "info" });
		},
		question(text) {
			toast.fire({ title: text, icon: "question" });
		}
	};

	/**
	 * 基础配置集合
	 * @author 油小猴
	 * @author hmjz100
	 */
	const config = {
		base: {
			num: "865746",
			license: "AGPL3",
			service: {
				account: "https://pic.rmb.bdstatic.com/bjh/8b9e14345b3cdf96aedac2f3971adcb02681.png"
			},
			dom: {
				footer: `<a class="pl-a" target="_blank" rel="noopener noreferrer" href="https://github.com/lesir831/FluxSwift">FluxSwift</a> · 基于 <a class="pl-a" target="_blank" rel="noopener noreferrer" href="https://github.com/hmjz100/LinkSwift">LinkSwift</a>`,
				method: {
					fluxdown: {
						title: "FluxDown 下载",
						footer: "<p>推送后在 FluxDown 中选择保存目录。若直接开始下载，请关闭「免打扰下载」。</p>"
					},
					api: {
						title: "API 下载",
						footer: "<p>可使用浏览器下载，或推送至本机 FluxDown 确认保存目录。</p>",
						enhance: "通过脚本管理器的跨域请求功能下载文件多个分片，在内存聚合为 blob 地址后，下载文件。<br/><br/>此方法能够向服务器提供正确的请求头，可自动满足部分网盘的请求头要求，而无需手动设置；<br/>支持多线程、智能多分片，可在当前页面显示预估剩余时间、下载进度、速度；<br/><br/>浏览器对此方法的下载线程与文件大小（2GB 内，可能更小）以及系统内存有限制！<br/>下载超过限制的大文件时，进度可能不到 100% 就会导致浏览器卡顿！<br/>因此，非<b>必要情况（例如系统环境无法安装程序）</b>下，不建议使用此功能！",
						normal: "通过浏览器直接访问下载地址来下载文件。<br/><br/>此方法无法向服务器提供正确的请求头！所以在服务器对请求头有限制的情况下可能会失败！<br/>点击后需等待浏览器弹出提示才可点击下个下载，否则只会下载后者。适用于支持 iframe 的浏览器",
						idm: "通过从 IDM 扩展的捕获方法，将下载地址“捕获”给 IDM 使其弹框；<br/><br/>此方法能够向服务器提供正确的请求头，可自动满足部分网盘的请求头要求，而无需手动设置；<br/>理论上仅适用于版本较新的 IDM，<b>使用前请确保您已经配置好 IDM 服务参数。<b>"
					},
					aria2: {
						title: "Aria2 下载",
						footer: `<p>RPC 适用于 <a href="https://www.youxiaohou.com/zh-cn/motrix.html" target="_blank" class="pl-a" data-no-instant="1"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-link"></use></svg>Motrix</a>，<a href="https://www.youxiaohou.com/download.html" target="_blank" class="pl-a" data-no-instant="1"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-link"></use></svg>Aria2 Tools</a>，<a href="https://www.youxiaohou.com/download.html" target="_blank" class="pl-a" data-no-instant="1"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-link"></use></svg>AriaNgGUI</a></p>
						<p>命令行适用于 <a href="https://www.youxiaohou.com/zh-cn/xdown.html" target="_blank" class="pl-a" data-no-instant="1"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-link"></use></svg>XDown</a> 及 <a href="https://www.youxiaohou.com/zh-cn/linux.html#linux-shell" target="_blank" class="pl-a" data-no-instant="1"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-link"></use></svg>Linux Shell 命令行</a></p>`,
						manager: {
							youxiaohou: "访问原作者的 Aria2 管理页面以查看下载任务，功能较少",
							ariang: "访问 AriaNg 的官方 Demo 以查看下载任务，功能较多"
						}
					},
					curl: {
						title: "cURL 下载",
						footer: `<p>适用于 <a href="https://www.youxiaohou.com/zh-cn/curl.html" target="_blank" class="pl-a" data-no-instant="1"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-link"></use></svg>Windows，Linux，MacOS 终端</a></p>`
					},
					bitcomet: {
						title: "比特彗星下载",
						footer: `<p>适用于 <a href="https://www.youxiaohou.com/zh-cn/bitcomet.html" target="_blank" class="pl-a" data-no-instant="1"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-link"></use></svg>比特彗星</a></p>`,
						normal: "点击打开 BC 地址以手动调起比特彗星下载，右键可复制 BC 地址",
						sendto: "除非 BC 地址无法调起比特彗星，否则不建议使用此方式<br/><br/>由于比特彗星内置的远程下载 Web API 服务代码存在缺陷，请求可能会随机出现“发送失败 - 服务器返回空请求”错误，实际上客户端已成功开始下载<br/>由于脚本无法准确判断请求是否真正成功，即使出现错误，也会提示“成功”"
					},
					abdm: {
						title: "ABDM 下载",
						footer: `<p>适用于 <a href="https://abdownloadmanager.com/" target="_blank" class="pl-a" data-no-instant="1"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-link"></use></svg>AB Download Manager</a></p>`
					}
				},
				copy: {
					name: "点击复制文件名",
					link: "点击复制下载地址",
					curl: "点击复制 cURL 命令行",
					aria2: "Aria2 没启用 RPC？点击复制 Aria2 命令行",
					bitcomet: "点击打开 BC 地址以手动调起比特彗星下载，右键可复制 BC 地址",
					mirrors: "点击复制镜像地址",
					all: {
						link: "点击复制全部下载地址",
						curl: "点击复制全部 cURL 命令行",
						aria2: "Aria2 没启用 RPC？点击复制全部 Aria2 命令行",
						bitcomet: "点击复制全部 BC 地址，可粘贴到比特彗星中下载"
					}
				},
				themes: [
					{ color: "#09AAFF", name: "度盘|经典蓝" },
					{ color: "#2594ed", name: "哔哩|宝石蓝" },
					{ color: "#3181f9", name: "移动|彩云蓝" },
					{ color: "#0d53ff", name: "夸克|极简蓝" },
					{ color: "#637dff", name: "度里叁|霞光紫" },

					{ color: "#18a497", name: "OpenAI|经典青" },
					{ color: "#32ccbc", name: "果核|碧波绿" },
					{ color: "#8bc24a", name: "哔哩|早苗绿" },
					{ color: "#518c17", name: "度盘|盎然绿" },
					{ color: "#2271b1", name: "文派|默认蓝" },

					{ color: "#ff679a", name: "哔哩|少女粉" },
					{ color: "#f969a5", name: "度盘|幸会粉" },
					{ color: "#574AB8", name: "度盘|星空紫" },
					{ color: "#9c28b1", name: "哔哩|罗兰紫" },
					{ color: "#b673ab", name: "度盘|物语紫" },

					{ color: "#f44236", name: "哔哩|高能红" },
					{ color: "#cc3235", name: "度盘|平安红" },
					{ color: "#ff6800", name: "光鸭|默认橙" },
					{ color: "#ed944b", name: "度盘|周年橙" },
					{ color: "#fec107", name: "哔哩|咸蛋黄" },

					{ color: "#f8d800", name: "果核|柠檬黄" },
					{ color: "#0396ff", name: "果核|默认蓝" },
					{ color: "#f6416c", name: "果核|玫瑰红" },
					{ color: "#bca280", name: "度盘|午后棕" },
					{ color: "#59524c", name: "文派|咖啡灰" }
				]
			},
			icon: {
				idm: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAQAElEQVR4nNRaC5ScZXl+vv82MzszO3tJsrsh94SLXCwx3EQNpBVbC9bqES9Yq2BVpOeUWlFrrZbTHix3ajmooMApIJfkVE/Fyh0aiQQhEHJdNsludrO72WR3dmZ2bv/9+/p8/yQQkQJCwjn9Nt/+szPz///zvt/zPu/7fn8M/D8fFt6Gced//vxdAzPtZ2Ud43RHTC2ti96CF5m2Kztj2842RFgaL43/eoNZuvXJgll7+uqrB2pv9NoCR2jcccdl2d7eVZ/K57o+Z9rGaUIoO207cMN98OP9qLkT2DM1jVH5YfhiKdL+LpT8LqSqD+00Kz9fPRZ85Mf3XvmV4de7zxEx4N/v/dhHT5h3weXduaNP0rcwTUcCoYQcQTabRzqzGEoFCL0XUJwZwSMjx0C6e9Rk7mLhe7Di6n7UyzPFuDn8PTXz4HVrbrjBxdthwGXXfCDb0yNuOGXxZV+YVejjOzKSsgFTDcIxd8LJnox09j0wDYd3NiBjRSNG8NhoDc83z1Rms4xQdSLwAb8B262WEU0/+1SlOP6Fx26+aPsr76eU4lUO07j0iit6Zs2u3j+77cQvWP4e6dU3RoE3BBWsB+JHUArK8FSEenMCM7W1cBuPoj0vOQtozxCtFcFIZyAsBcNUMG2EVroQqvyKM8380Y+d9pk7/vDV7ntYDPj8V77SlW9/8mdO3l2Vc8pRMLNWCiUJfhOqlQ3YM0Hwvg8/eg6B8Qgq0XZsHH0U+0v/BSvbjqW5pio44zDa0hCmSFBp1wrTgOGkQ5vRlM7P+empH/3GysNuwNmXP2EVukf/I9c5/G4DZlQMtyBoy8DDKNyUi7itG53dJ+Go/ALk/DH0ZCuYu/A4GKdcj62FP8XjgcTmzrORmTUfKbvlfU1sKQ6gM2wakgrtTKFgZJbefeYHP7H00Pu/ZRld6K37WvuSLecZIhNbvKHdHqKc2YaqeB4IHPRmz0DfrL9EWu1HRsRItTmIU31YhgBBejYqpLLfBmRDRVq1PK9oAfkNyaNUfMOIGTcqNNKzj2oai360YsUX//i5524JBaXtLa3AM1tvOTWXeepbThYqnRbKJH+VMhm6DUxPhaiMdaIQvwO22YCcsw2peV1QmbnowlYco56gEYOYjyLaTRqeoVo5nIbQ0QnJJYgjvoz4i/+kEjAMEcHpXVVOhX+FN7MCG9TNdu/0vpUpW56XDtzlP1gzfIKdGs1aphMZDEIptOdiRG4bct4ZOPHYlZg16zRk2y24zhbQNBhiMZlRoKsbaMOTaqGaQSRPRB3Hojg9DFUMERmrEvBxGPPoI6QsxVEMJWmGacG2839fOOnce2e2/Hf5DRswNvXd88T06Lfs6foZ1p46BgdS6N8zgjnzmnEk21D3qRx6+elBI+OjZ1kII5UiJbRhu5FBJ73FdIAsZ55ftPm+haI4FV1iM/K7H0E8XEUUnow4t4pHiSgIEQcewQc8hlzZkB6S5JO9IAvrghngptc1YO/ea48TTv1qc7r0IbGtCTUewWLgPTvJ07MvKsMyKOYBHMeA7zloROQtQoyZj6Mm1qNsnIB00I1jFjR5tXmc5EsiM0q5SKPhDmFr6Vjscv4EjUUdcIsCwQyv4EaIfJdGNAjeF3HYhAxd5o5IaVwk2qeB83/4mgaMT15zoYmZa8SWarfaxAs0PBhhiHrDxLb6BJw83R7bKmYACjrXyYQiikkUvvYaaWQyJhqpEeRneRBiFmL4hB8QAEMXvJ60MdFYislagSvYiTorIK+pEBB86FHBvBqNqIooqNMIPRlLnPqGNGB596Kho/9PA/YWr/4XK5z5R2MdT9xRZyVA68tMkdUIu10D0/kS5kgLjFsGGHmfBJpUim8EniOCItWm4sC0THSlFOpOwJVvqhymUYs7MBqejikvixF1MqZ52ZmiQqOq4NUiZmGPRpBOHsH7vL9f42wgDPWK0LDQj5WS6djzTn9VA/buv/paW9a+qtY1EvDSI3X28uQ66xcyYFvIokyEKhUYKuXaUJbHSoeiRx1tM1nypEMVNgzEZNdMfwr1SQtjy3w0lpSQCyoYGu/ChMqTYu9AqQwUp2hASaFZIfgawTcrBF8RoVdF6NMQGhAmVGoSPB0ZeaRSyHAIT/odAwYnrrvSsWe+qjYS9E5+OaQCjDGQCN4nuFq+7endbX1DfrT7k8IgbC+FqE0mrBSUPl3fgIoRC9IlS6+TW/uzPupMSNUxExOD70Y1+yk6YhYadQMzZFO1IlGvhHDrDXq/QvpUCZ70IW2ihEYt+kQvTW2INkIu+i0Dnp+659ttYvs3VMmD2kTgrBjlFBNOkxJmCTht6TsH28wv3b+h/PneXvOCUtiIHUMySBWskB4nM+u6+uTRZp2jzWo4CpGgNJYE9o7aGPE+CbTPIb8Bl7NZj9Gk191GLfF8Ap7ApaaM9jrBawMSY3z9d/Mlg6T08y8ZsL58/9nt/qZ/dtI+5DCBNwIIjzJWI3idYbPpu+fPGBcuunVN3HP8B9sL6SyaRX5wlA5Mm55i4qVkwoxhsRywbKqSrmvIaTvjwpABJicuoCothaLHta4HHusjr0G+1xPgQQKs2QJK1YkPgtYBnBjBz0ihOHCT1yqMRGLATvXL1NjU4PVkJQOR3CoGpAF119XJg/WJbQ6kHeNLYs2aWH+faalUdbtRK+dJkxK0rkXUGJPeTn5YyOkWwOEUhomKjoF9l8JLX8ygnkEc+8ywgQ7GxMssW0XiWc3vBGCzZQBnizL1BLQ6+DmxhUFAbIGbGLB9onhuQUwut+nBWBtAqaQe8susKJldGZw3zvn+mvrB1Yrcxni92YGpap/IlEpKBKztSZN6NY0gMAncZ6WzFHbbbOScp0gPgen66TCivZQqApGRTkpJYtKZNplaXXiUmttabQ7ofmJURGOS6SVGBZRYizEWWXI8MWA/Ji+aq3TTQ9oQiEjrG7S8z+CkGea6Q2MldBuDbqrmTVSOcgq5wdi0SIOxLIZmPkMez6OXQyBzFESqA7Z8P+bPuZLMehT+5AJIazZX2RZMSFwJOkiDZkDISHvYT45RYhzB6veZJCVBh0GLXgFbtqwzjd6eGnYNG9utR/fdtmRjvHuVaQSJAXQnVC/Bs/kwqDp8FfJ2jUMN6MotHPRkdahe946frnTGqcw+BuRczL6gaNk0vrFtjmyOFJVXbCjP78Zo5cNcDR8i+B+KwRK6aD4Vy2Me3gsvTBEsywpSKoyo0bKZ5BRdPsiYM6jyvGFCK/F1hDzzSU9H3ajVSMTQedaqSO/MChptHhVHyCDRV7GQVyhQQ/yYtTja+BZ7W+w6aMCuXQ/4p5117todI9PHj00t5Hku5uSmoIZ3IvORdlF475CpymmEE3nlD7FkGPBR25NXUT2rjOaeBGjK4veNKTb5i/g36SrjhCIiniTV9tOQFAPfQ8HYyUZnPzxTV6vsDawY1XpsFMt2f+jmN1nNhlxRz7r0hY93cCpdBrYzIM+k739BCjEwZdP8HHH/7NBVMGVwnwrrF/t+RgxPnaiq1X2YP+Ep/8kOIXRrU6D6LCoKZ4kQuVU2Otiou2OOqg9klN9fVbXhNnhTS5h6GVomxdcKkLfH0JHajNikIZQKxf7BJcVcliq6AlKspuu1ICmvPd8hnmFP3LL5toc3dv/qnD4u7BcZGIauHtlAGLpG+A1PfFgiKBss+HMXLf7BfbcfakOua8Hj6XzPSjPVHso4g/lnKGPxytgUKRuZsxzGAGU0TMp76GJJUWIlj7pMdpl5a7tj5W6dUsZuX9kTVWXWmXkj5g/DIGCJCtvQgBEopMEjyy7mG5ZBZhQY9UYtu9z3ZwatsJmbLbtD7KD3X6AB76Z5Hk/WVuJ0omS35DwcI9zX/OHuL33cW3zz6nsOGMDgNa9g8nmfrYtoFar6foe1PXNDiUq2XiG90k6KTwobKUJ5JbhYU4XxpfIRMstDYa3IiEDnkKmcag6ysH2xobAzVNFwqOIq7Y5ojC54uQQRjZCs47x66hYNPvHieedffMlE1ws9M1zGAeVjIVdiLtFrXWfHBtHHPLCIjUgUmaqoPnLpye/Kfef973nmql8/5zPtDxq5/FImpJONBKNE9/GWYbC3jcss8Jr03gJaqjTwKLlqRPCslBAysDzKdUCVCWQIv435eh418A9M4Z4Bwz9FiHgZJSVL4C4N4IqpmjL9RmazW2j7LJpNrToQP/rplrXPHH3rysnZL6BEWeuhAZdQfVaQhSGTUNKk6hKenpA7BaLfOAhGsjvsoO17kVL33O7udW9ZO/5UuaaWO6l09M4LO8zcbIsLwt5Dlxgst6x3sczwZStQtSGcQWJEC3xIx4VSvyZl9IYXfzSNldClLu9dJ/hxdskbhYgs+9up5c1/m/o4krxkfvazXz9tb9k8tdS3Hr7hYZxU2siZ4wWWMGhszV19FfJX9LBMOIENzTK3Oyx458axccHpZmfv8nk928umONUUpm320eSCFHFS0LEDGGPGdbiec1k6UBp9AvcJ1KfC+MojXV141HtXH/lexM+T/KB7DJ8x5GmUTKazed0VLGlOUiu5S/b5zAfEe53j7A3i/rWbP/3Mls67dhx/G0aPWc0Sl5HOyV4EH6YSfMKwsJgrwUuwKBMvNVQeV8Rr2AgmGKx70ywrnHiqLMwHmHDWhzU4emdBm07uxjEN/yOeS9EJXRZ2pE/ibXrdZ1kRcCU0tRQrWUPvp0gkwZ7sDenei/1CzH4h3s05lMxSPC2/Hp6In1iFbPC4YzaKhac/NqvcmEb16F9QiWJUnBi32x7W2xYNMfF+XmeB3nNiQNZ8AxWWwtxhZiltIV7KGdtmF7V7/qDEE5uYDHVOkjKZUcgVeJBGfIg7DXNJH5d0UX4ydUDrHQi9laIdo/S+kN6NmCboEfJ/gOcTtJzgTLZd1GOmgy+HL2AnNhzYG73x7g03bepPX1LjdsjYcXdjctn9cNNM6RSRIEMecytzCQGdyTL5lECgl82KxfomoiFBpCXO4lEbkcJw2cTdu1gO4wB4GSelQewxeDMRzE9QWTvIcla6iav1qmrA7AviUfbCGvCLPHcP16+K1meUdOEwMAxcQZ99F89pcW6NxIDVD6w79lfPYcNU0co12LBPznsUU8etgVvYR61k8NpIpCymFFIsMItL2tcU6GYR18FgzbAXECHLAXZqDTb2z0y5TEBBErQ6YEO+1kYETXq8h/3DX9jJho7UHu4n4G2cOwh6Su9yISnfhd7/5WoIvVUDDMBQl0ab8BBeMV7anb7qpocuf7pf/VNAIC6b9lp+CNNciXrvs4hSbKSV3k3W+830FAUsZj+vlcaMmTPpFourYEcOHNY2tqvrGV2MEbxsSWWYtIAyOd/IMDGyMI2GVaIwyXB0nd6Km4T5CTJtgHFnaMjLsBmTeJXxUkOTieN/7TKbK0dq5iq9QWVN9qBj34WwO05Fre9JuB3bIc1KkowEaWRqhYhbm5hSZ0ktdzoApMDOJQAAAs5JREFUaUzMQGGOJegoUZ44sfyAx7hvFD4tW/RI8e+MSIAmQ6mXkSnuTgLfDPvl9/Ea47eeD1x//eqj1m3yf7m3Jt6pjQg8k021RSBNxsQYvGw/9zN3sZ+dIJ467+EnPOZWFtXDZCvpwOaOg8GK0U+PJptTeo8zwZfUMpyaJjuRBDla+7it9/GyHXT7M4ahvhhuwya8zvidBxx/+w939u3Y4d03VonfJ7klEjImAlal+qFDHOjymknGrDGwGKgWN3JYeBE9TbCpVWk4UTdkfgyV+bdSFhP7Xnaslkc+plCNA3dWrRiGehk7jbkxdvBNUqaBNzBe9QnNJZevzg1vnbhqcDS8xOXdlQ5grQaaLsned6J3BCbQ4qvQ8qZ3kDnp2uw+FBdfxe9SThOaqZZETpHjQ/qUFtxDGUPkY8y8fxcPYA1+j/Gaj5jO/eR1f7Znj//d6Rl5AreYIWzj4P53Al4dchH9tsZu8JfuyCbnX8tHLJOtONFf1N5/kcd6y4BDsfOPB7ml9GXvRQzj9xzma324c+vDA2d98JyfpE05Griyh8XZXBkc1AlmTV3siQMGaDowk6qAJUTNhp/vh8wUubUvWhwvQfeutPAQ8K0g+k60A38dFVHGmxhv+CHf+eevNsdnBs6qVow/b7rxyiAUy2IpsjiwEtoY2+beEeVwfk9hbH/fmuqAXHu8pdEzFuL+A9w3cJDw27iMfxMN4HG8hfGmnlKeffblVkma81kYHM2+uDNfyHX3zRGdrE6HFi3Old53QtfGH+++5px1A1vucmiUVh45qJKt95YaidtYsH2DTUgRb3EcsQfd9kU4hQXs0+S+KftpRF1nWFXmQn0t7MetOEzjsD1mfeVgYh7mhsC0mhEJdSha60j/lYcTvB5HzADcQnoojMtJrfXi2qihzgn6+XDsMI8j+p89ZMV4TNbl9fF2dReO0DhiMfB2jf8FAAD///GAmTsAAAAGSURBVAMARuGORHSM5lQAAAAASUVORK5CYII="
			}
		},
		$baidu: {
			api: {
				ua: {
					downloadLink: "pan.baidu.com"
				},
				getAccessToken: "https://openapi.baidu.com/oauth/2.0/authorize?response_type=token&scope=basic,netdisk&client_id=omiOnr2tYnN9vSyDErcVFWpPU2mZA7YO&redirect_uri=oob&confirm_login=0",
				getLink: "https://pan.baidu.com/rest/2.0/xpan/multimedia?method=filemetas&dlink=1",
				getFiles: "https://pan.baidu.com/rest/2.0/xpan/file?method=list&showempty=1",
				getShareLink: "https://pan.baidu.com/api/sharedownload?channel=chunlei&clienttype=0&web=1&app_id=250528",
				getShareSign: "https://pan.baidu.com/share/tplconfig?fields=sign,timestamp&channel=chunlei&web=1&app_id=250528&clienttype=0&view_mode=1"
				// getShareFiles: "https://pan.baidu.com/rest/2.0/xpan/share?method=list&showempty=1"
			},
			mount: {
				home: ".frame-main>div>div>div>div:has(.g-dropdown-button.g-new-create)",
				main: ".wp-s-agile-tool-bar__header",
				share: ".module-share-top-bar .x-button-box .g-dropdown-button.tools-more",
				share_v2: ".module-share-bottom-bar.share-bottom-btns > .bar > .x-button-box"
			},
			dom: {
				enhance: `+<br/>此方式可以自动设置用户代理(UA)，然后下载。<br/>此方式的下载请求<b>可能会</b>被<b>旧版 IDM</b> 捕获。`,
				normal: `+<br/>此方式<b>无法下载超过 50MB 的文件</b>，若超过点击会无反应（服务器 403）。<br/>此方式的下载请求<b>可能会</b>被 IDM 捕获。`,
				copy: `注：此服务直接访问超过 50MB 文件的直链会导致服务器回报 403 错误<br/>如需访问，<b>请修改用户代理(UA)为 "pan.baidu.com"</b>`
			}
		},
		$aliyun: {
			api: {
				getLink: `https://${location.host.replace("www", "api")}/v2/file/get_download_url`,
				getShareLink: `https://${location.host.replace("www", "api")}/v2/file/get_share_link_download_url`
			},
			mount: {
				home: `[class^="header--"]>[class^="actions--"]`,
				share: `[class^="banner--"]>[class^="right--"]`,
				list: `[class^="node-list-table-view--"]`,
				grid: `[class^="node-list-grid-view--"]`,
				switch: `[class^="switch-wrapper--"]`
			},
			dom: {
				enhance: `+<br/>此方式可以自动设置 Referer，然后下载。<br/>此方式的下载请求<b>不会</b>被 IDM 捕获。`,
				normal: `+<br/>此方式的下载请求<b>可能会</b>被 IDM 捕获。`,
				copy: `注：此服务直接访问直链会导致服务器回报 403 错误<br/>如需访问，<b>请修改 Referer 为 "https://${location.host}/"</b>`,
				filename: `注：此服务在下载高峰期时<b>可能不会</b>向客户端回报文件名，下载时需要复制文件名。`
			}
		},
		$mcloud: {
			api: {
				getLink: "https://personal-kd-njs.yun.139.com/hcy/file/getDownloadUrl"
			},
			mount: {
				home: ".top_button",
				share: ".top-btns"
			},
			dom: {
				enhance: `+<br/>此方式的下载请求<b>不会</b>被 IDM 捕获。`,
				normal: `+<br/>此方式的下载请求<b>可能会</b>被 IDM 捕获。`
			}
		},
		$tcloud: {
			api: {
				getAccessToken: "https://api.cloud.189.cn/open/oauth2/ssoH5.action",
				getLink: "https://api.cloud.189.cn/open/file/getFileDownloadUrl.action"
			},
			mount: {
				home: "[class*=\"FileHead_file-head-left\"]",
				share: ".nav-opea"
			},
			dom: {
				enhance: `+<br/>此方式的下载请求<b>不会</b>被 IDM 捕获。`,
				normal: `+<br/>此方式的下载请求<b>可能会</b>被 IDM 捕获。`
			}
		},
		$xunlei: {
			api: {
				mirror: [
					"vod0780-aliyun04-vip-lixian.xunlei.com", "vod0781-aliyun04-vip-lixian.xunlei.com", "vod3379-aliyun04-vip-lixian.xunlei.com", "vod3429-aliyun04-vip-lixian.xunlei.com", "vod3459-aliyun04-vip-lixian.xunlei.com", "vod3533-aliyun04-vip-lixian.xunlei.com", "vod4252-aliyun04-vip-lixian.xunlei.com", "vod4253-aliyun04-vip-lixian.xunlei.com", "vod4320-aliyun04-vip-lixian.xunlei.com", "vod4321-aliyun04-vip-lixian.xunlei.com", "vod0555-aliyun06-vip-lixian.xunlei.com", "vod0556-aliyun06-vip-lixian.xunlei.com", "vod1284-aliyun06-vip-lixian.xunlei.com", "vod1285-aliyun06-vip-lixian.xunlei.com", "vod1363-aliyun06-vip-lixian.xunlei.com", "vod1372-aliyun06-vip-lixian.xunlei.com", "vod1629-aliyun06-vip-lixian.xunlei.com", "vod1630-aliyun06-vip-lixian.xunlei.com", "vod1703-aliyun06-vip-lixian.xunlei.com", "vod1704-aliyun06-vip-lixian.xunlei.com", "vod1844-aliyun06-vip-lixian.xunlei.com", "vod0254-aliyun08-vip-lixian.xunlei.com", "vod0255-aliyun08-vip-lixian.xunlei.com", "vod0256-aliyun08-vip-lixian.xunlei.com", "vod0257-aliyun08-vip-lixian.xunlei.com", "vod0261-aliyun08-vip-lixian.xunlei.com", "vod0262-aliyun08-vip-lixian.xunlei.com", "vod0263-aliyun08-vip-lixian.xunlei.com", "vod0264-aliyun08-vip-lixian.xunlei.com", "vod0759-aliyun08-vip-lixian.xunlei.com", "vod0760-aliyun08-vip-lixian.xunlei.com", "vod9410-aliyun08-vip-lixian.xunlei.com", "vod9411-aliyun08-vip-lixian.xunlei.com", "vod9412-aliyun08-vip-lixian.xunlei.com", "vod0080-b02-vip-lixian.xunlei.com", "vod0432-b02-vip-lixian.xunlei.com", "vod0531-b02-vip-lixian.xunlei.com", "vod0532-b02-vip-lixian.xunlei.com", "vod0533-b02-vip-lixian.xunlei.com", "vod0534-b02-vip-lixian.xunlei.com", "vod0537-b02-vip-lixian.xunlei.com", "vod0563-b02-vip-lixian.xunlei.com", "vod0565-b02-vip-lixian.xunlei.com", "vod0566-b02-vip-lixian.xunlei.com", "vod0568-b02-vip-lixian.xunlei.com", "vod0571-b02-vip-lixian.xunlei.com", "vod0572-b02-vip-lixian.xunlei.com", "vod0573-b02-vip-lixian.xunlei.com", "vod0595-b02-vip-lixian.xunlei.com", "vod0596-b02-vip-lixian.xunlei.com", "vod0597-b02-vip-lixian.xunlei.com", "vod0598-b02-vip-lixian.xunlei.com", "vod0636-b02-vip-lixian.xunlei.com", "vod0637-b02-vip-lixian.xunlei.com", "vod0638-b02-vip-lixian.xunlei.com", "vod0639-b02-vip-lixian.xunlei.com", "vod0640-b02-vip-lixian.xunlei.com", "vod0641-b02-vip-lixian.xunlei.com", "vod0642-b02-vip-lixian.xunlei.com", "vod0643-b02-vip-lixian.xunlei.com", "vod0644-b02-vip-lixian.xunlei.com", "vod0645-b02-vip-lixian.xunlei.com", "vod0646-b02-vip-lixian.xunlei.com", "vod0647-b02-vip-lixian.xunlei.com", "vod0648-b02-vip-lixian.xunlei.com", "vod0649-b02-vip-lixian.xunlei.com", "vod0650-b02-vip-lixian.xunlei.com", "vod0651-b02-vip-lixian.xunlei.com", "vod0652-b02-vip-lixian.xunlei.com", "vod0653-b02-vip-lixian.xunlei.com", "vod0654-b02-vip-lixian.xunlei.com", "vod0725-b02-vip-lixian.xunlei.com", "vod0726-b02-vip-lixian.xunlei.com", "vod0727-b02-vip-lixian.xunlei.com", "vod0006-b05-vip-lixian.xunlei.com", "vod0009-b05-vip-lixian.xunlei.com", "vod0010-b05-vip-lixian.xunlei.com", "vod0011-b05-vip-lixian.xunlei.com", "vod0012-b05-vip-lixian.xunlei.com", "vod0013-b05-vip-lixian.xunlei.com", "vod0014-b05-vip-lixian.xunlei.com", "vod0043-b05-vip-lixian.xunlei.com", "vod0044-b05-vip-lixian.xunlei.com", "vod0045-b05-vip-lixian.xunlei.com", "vod0051-b05-vip-lixian.xunlei.com", "vod0053-b05-vip-lixian.xunlei.com", "vod0054-b05-vip-lixian.xunlei.com", "vod0055-b05-vip-lixian.xunlei.com", "vod0139-b05-vip-lixian.xunlei.com", "vod0140-b05-vip-lixian.xunlei.com", "vod0141-b05-vip-lixian.xunlei.com", "vod0142-b05-vip-lixian.xunlei.com", "vod0143-b05-vip-lixian.xunlei.com", "vod0349-b05-vip-lixian.xunlei.com", "vod0001-c01-vip-lixian.xunlei.com", "vod0002-c01-vip-lixian.xunlei.com", "vod0003-c01-vip-lixian.xunlei.com", "vod0004-c01-vip-lixian.xunlei.com", "vod0005-c01-vip-lixian.xunlei.com", "vod0070-h01-vip-lixian.xunlei.com", "vod0071-h01-vip-lixian.xunlei.com", "vod0074-h01-vip-lixian.xunlei.com", "vod0075-h01-vip-lixian.xunlei.com", "vod0131-h01-vip-lixian.xunlei.com", "vod0132-h01-vip-lixian.xunlei.com", "vod0153-h01-vip-lixian.xunlei.com", "vod0088-h04-vip-lixian.xunlei.com", "vod0089-h04-vip-lixian.xunlei.com", "vod0090-h04-vip-lixian.xunlei.com", "vod0091-h04-vip-lixian.xunlei.com", "vod0092-h04-vip-lixian.xunlei.com", "vod0093-h04-vip-lixian.xunlei.com", "vod0094-h04-vip-lixian.xunlei.com", "vod0097-h04-vip-lixian.xunlei.com", "vod0098-h04-vip-lixian.xunlei.com", "vod0099-h04-vip-lixian.xunlei.com", "vod0100-h04-vip-lixian.xunlei.com", "vod0101-h04-vip-lixian.xunlei.com", "vod0105-h04-vip-lixian.xunlei.com", "vod0128-h04-vip-lixian.xunlei.com", "vod0129-h04-vip-lixian.xunlei.com", "vod0143-h04-vip-lixian.xunlei.com", "vod0317-h04-vip-lixian.xunlei.com", "vod0318-h04-vip-lixian.xunlei.com", "vod0319-h04-vip-lixian.xunlei.com", "vod0320-h04-vip-lixian.xunlei.com", "vod0003-h05-vip-lixian.xunlei.com", "vod0004-h05-vip-lixian.xunlei.com", "vod0007-h05-vip-lixian.xunlei.com", "vod0008-h05-vip-lixian.xunlei.com", "vod0009-h05-vip-lixian.xunlei.com", "vod0010-h05-vip-lixian.xunlei.com", "vod0012-h05-vip-lixian.xunlei.com", "vod0013-h05-vip-lixian.xunlei.com", "vod0014-h05-vip-lixian.xunlei.com", "vod0017-h05-vip-lixian.xunlei.com", "vod0097-h05-vip-lixian.xunlei.com", "vod0098-h05-vip-lixian.xunlei.com", "vod0099-h05-vip-lixian.xunlei.com", "vod0116-h05-vip-lixian.xunlei.com", "vod0117-h05-vip-lixian.xunlei.com", "vod0121-h05-vip-lixian.xunlei.com", "vod0122-h05-vip-lixian.xunlei.com", "vod0131-h05-vip-lixian.xunlei.com", "vod0145-h05-vip-lixian.xunlei.com", "vod0146-h05-vip-lixian.xunlei.com", "vod0184-h05-vip-lixian.xunlei.com", "vod0185-h05-vip-lixian.xunlei.com", "vod0221-h05-vip-lixian.xunlei.com", "vod0222-h05-vip-lixian.xunlei.com", "vod0223-h05-vip-lixian.xunlei.com", "vod0224-h05-vip-lixian.xunlei.com", "vod0225-h05-vip-lixian.xunlei.com", "vod0227-h05-vip-lixian.xunlei.com", "vod0252-h05-vip-lixian.xunlei.com", "vod0253-h05-vip-lixian.xunlei.com", "vod0254-h05-vip-lixian.xunlei.com", "vod0001-m01-vip-lixian.xunlei.com", "vod0002-m01-vip-lixian.xunlei.com", "vod0003-m01-vip-lixian.xunlei.com", "vod0006-m01-vip-lixian.xunlei.com", "vod0007-m01-vip-lixian.xunlei.com", "vod0008-m01-vip-lixian.xunlei.com", "vod0010-m01-vip-lixian.xunlei.com", "vod0011-m01-vip-lixian.xunlei.com", "vod0012-m01-vip-lixian.xunlei.com", "vod0013-m01-vip-lixian.xunlei.com", "vod0014-m01-vip-lixian.xunlei.com", "vod0019-m01-vip-lixian.xunlei.com", "vod0020-m01-vip-lixian.xunlei.com", "vod0021-m01-vip-lixian.xunlei.com", "vod0022-m01-vip-lixian.xunlei.com", "vod0064-txyun08-vip-lixian.xunlei.com", "vod0065-txyun08-vip-lixian.xunlei.com", "vod0066-txyun08-vip-lixian.xunlei.com", "vod0067-txyun08-vip-lixian.xunlei.com", "vod0068-txyun08-vip-lixian.xunlei.com", "vod0069-txyun08-vip-lixian.xunlei.com", "vod0070-txyun08-vip-lixian.xunlei.com", "vod0340-txyun08-vip-lixian.xunlei.com", "vod0341-txyun08-vip-lixian.xunlei.com", "vod0032-z01-vip-lixian.xunlei.com", "vod0035-z01-vip-lixian.xunlei.com", "vod0036-z01-vip-lixian.xunlei.com", "vod0037-z01-vip-lixian.xunlei.com", "vod0038-z01-vip-lixian.xunlei.com", "vod0039-z01-vip-lixian.xunlei.com", "vod0040-z01-vip-lixian.xunlei.com", "vod0041-z01-vip-lixian.xunlei.com", "vod0042-z01-vip-lixian.xunlei.com", "vod0091-z01-vip-lixian.xunlei.com", "vod0093-z01-vip-lixian.xunlei.com", "vod0131-z01-vip-lixian.xunlei.com", "vod0135-z01-vip-lixian.xunlei.com", "vod0136-z01-vip-lixian.xunlei.com", "vod0146-z01-vip-lixian.xunlei.com", "vod0155-z01-vip-lixian.xunlei.com", "vod0156-z01-vip-lixian.xunlei.com", "vod0167-z01-vip-lixian.xunlei.com", "vod0195-z01-vip-lixian.xunlei.com", "vod0196-z01-vip-lixian.xunlei.com", "vod0281-z01-vip-lixian.xunlei.com"
				],
				getLink: "https://api-pan.xunlei.com/drive/v1/files/",
				getCaptchaToken: "https://xluser-ssl.xunlei.com/v1/shield/captcha/init",
			},
			mount: {
				home: `[class*="FileMenu__menus--"], [class*="FileMenu__menu--"]`,
				share: `[class^="Share__batchActionBox--"]`
			},
			dom: {
				enhance: `+<br/>此方式可以自动设置文件名，然后下载。<br/>此方式的下载请求<b>不会</b>被 IDM 捕获。`,
				normal: `+<br/>此服务不会向客户端回报文件名，选用此方式下载需手动重命名文件。<br/>此方式的下载请求<b>不会</b>被 IDM 捕获。`,
				filename: `注：此服务不会向客户端回报文件名，下载时需要复制文件名。`
			}
		},
		$guangya: {
			api: {
				ua: {
					downloadLink: "Mozilla/5.0 (Linux; Android) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/34.0.1847.131 Safari/537.36"
				},
				getLink: "https://api.guangyapan.com/nd.bizuserres.s/v1/get_res_download_url",
				getShareLink: "https://api.guangyapan.com/nd.bizuserres.s/v1/get_share_download_url",
				getShareToken: "https://api.guangyapan.com/nd.bizuserres.s/v1/get_share_access_token"
			},
			mount: {
				home: `#root #app div > div:has(> .ant-btn.ant-btn-primary.ant-btn-color-primary .ant-btn-icon > .swangpan-icon-upload):has(> .ant-btn.ant-btn-default.ant-btn-color-default  .ant-btn-icon > .swangpan-icon-addfolder)`,
				share: `#root #app div > div:has(> .ant-btn.ant-btn-lg .ant-btn-icon > .swangpan-icon-download)`
			},
			dom: {
				enhance: `+<br/>此方式可以自动设置文件名，然后下载。<br/>此方式的下载请求<b>不会</b>被 IDM 捕获。`,
				normal: `+<br/>此方式的下载请求<b>可能会</b>被 IDM 捕获。`
			}
		},
		$quark: {
			api: {
				ua: {
					main: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36 QuarkPC/6.9.7.761 QuarkCloudDrivePC/6.9.7.761 quark-cloud-drive/2.5.40"
				},
				getLink: "https://drive-pc.quark.cn/1/clouddrive/file/download?pr=ucpro&fr=pc&sys=win32&ve=6.9.7.761",
				getSocialToken: "https://drive-social-api.quark.cn/1/clouddrive/chat/conv/file/acquire_dl_token?pr=ucpro&fr=pc&sys=win32&ve=6.9.7.761&fr=win&la=zh-CN&ch=pckk%40product_guanwan"
			},
			mount: {
				home: ".btn-operate .btn-main",
				share: ".share-btns"
			},
			dom: {
				enhance: `+<br/>此方式可以自动设置用户代理(UA)，然后下载。<br/>此方式的下载请求<b>不会</b>被 IDM 捕获。`,
				normal: `+<br/>此方式的下载请求<b>可能会</b>被 IDM 捕获。`
			}
		},
		$uc: {
			api: {
				ua: {
					main: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) uc-cloud-drive/1.8.8 Chrome/100.0.4896.160 Electron/18.3.5.16-b62cf9c50d Safari/537.36 Channel/ucpan_other_ch",
					secCh: `"Not=A?Brand";v="99", "Chromium";v="100", "Google Chrome";v="100"`
				},
				getLink: "https://pc-api.uc.cn/1/clouddrive/file/download?pr=UCBrowser&fr=pc&sys=win32&ve=1.8.8"
			},
			mount: {
				home: ".btn-operate .btn-main",
				share: ".file-info-share-buttom"
			},
			dom: {
				enhance: `+<br/>此方式可以自动设置用户代理(UA)，然后下载。<br/>此方式的下载请求<b>不会</b>被 IDM 捕获。`,
				normal: `+<br/>此方式的下载请求<b>可能会</b>被 IDM 捕获。`
			}
		},
		$123pan: {
			api: {
				ua: {
					main: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) 123pan/3.2.3 Chrome/108.0.5359.215 Electron/22.3.27 Safari/537.36 WebView/1.0",
					os: "123pan/v323(Windows10.0.26200)",
					version: "323",
					secCh: `"Not?A_Brand";v="8", "Chromium";v="108"`
				},
				getLink: "https://api.123pan.cn/api/v2/file/download_info",
				getShareLink: "https://api.123pan.cn/api/v2/share/download/info",
			},
			mount: {
				home: ".home-operator .home-operator-button-group",
				share: ".content .content-header-container-wrap .rightInfo, .single-file-sharing-container-content-file-operate"
			},
			dom: {
				enhance: `+<br/>此方式的下载请求<b>不会</b>被 IDM 捕获。`,
				normal: `+<br/>此方式的下载请求<b>可能会</b>被 IDM 捕获。`
			}
		}
	}

	/**
	 * 基础工具集合
	 * @author 油小猴
	 * @author hmjz100
	 */
	const base = {
		/**
		 * 注册 GreaseMonkey-Compatible-Manager 扩展菜单命令
		 * @author 油小猴
		 * @author hmjz100
		 * @description 包含 "设置"、"美化"、"更新" 和 "调试" 四个功能入口
		 */
		registerMenuCommand() {
			GM_registerMenuCommand("⚙️ 设置", () => {
				base.showSetting();
			});
			GM_registerMenuCommand("🍃️ 美化", () => {
				base.showBeautify();
			});
			GM_registerMenuCommand("📃 更新", () => {
				base.showUpdate();
			});
			GM_registerMenuCommand("🛠️ 调试", () => {
				base.showDebug();
			});
		},

		/**
		 * 判断 JavaScript 对象类型
		 * @author 油小猴
		 * @description 通过 Object.prototype.toString 精确识别对象类型
		 * @param {*} obj - 待检测对象
		 * @returns {String} 类型名称（全小写），如：array/number/null/date 等
		 * @example
		 * isType([]) // => "array"
		 * isType(null) // => "null"
		 */
		isType(obj) {
			return Object.prototype.toString.call(obj).replace(/^\[object (.+)\]$/, "$1").toLowerCase();
		},

		/**
		 * 获取 GreaseMonkey-Compatible-Manager 存储的值
		 * @author 油小猴
		 * @param {String} name - 存储键名
		 * @returns {*} 存储的值
		 */
		getValue(name) {
			return GM_getValue(name);
		},

		/**
		 * 设置 GreaseMonkey-Compatible-Manager 存储的值
		 * @author 油小猴
		 * @param {String|Array} path - 存储键名或路径数组
		 * @param {*} value - 要存储的值
		 */
		setValue(path, value) {
			if (base.isType(path) === "string") {
				GM_setValue(path, value);
				return;
			}
			const key = path[0];
			const obj = this.getValue(key) || {};
			let current = obj;
			for (let i = 1; i < path.length - 1; i++) {
				const keyPart = path[i];
				if (!current[keyPart]) current[keyPart];
				current = current[keyPart];
			}
			current[path[path.length - 1]] = value;
			GM_setValue(key, obj);
		},

		/**
		 * 删除 GreaseMonkey-Compatible-Manager 存储的值
		 * @author 油小猴
		 * @param {String|Array} key - 单个键名
		 */
		delValue(key) {
			return GM_deleteValue(key);
		},

		/**
		 * 从 localStorage 获取存储值
		 * @description 自动解析 JSON 格式内容
		 * @author 油小猴
		 * @param {String} key - 存储键名
		 * @returns {*} 存储的原始值或解析后的对象
		 */
		getStorage(key) {
			try {
				return JSON.parse(localStorage.getItem(key));
			} catch {
				return localStorage.getItem(key);
			}
		},

		/**
		 * 设置 localStorage 存储值
		 * @author 油小猴
		 * @description 自动 `JSON.stringify` `对象` `数组` 类型的数据
		 * @param {String} key - 存储键名
		 * @param {*} value - 要存储的值
		 */
		setStorage(key, value) {
			if (this.isType(value) === "object" || this.isType(value) === "array") {
				return localStorage.setItem(key, JSON.stringify(value));
			}
			return localStorage.setItem(key, value);
		},

		/**
		 * 删除 localStorage 存储值
		 * @author 油小猴
		 * @description 没什么特别的
		 * @param {String} key - 存储键名
		 */
		delStorage(key) {
			return localStorage.removeItem(key);
		},

		/**
		 * 剪贴板写入
		 * @author 油小猴
		 * @param {String} text - 要复制的文本内容
		 */
		async setClipboard(text) {
			if (typeof text !== 'string') text = String(text);

			// 尝试 GreaseMonkey-Compatible-Manager API，这种方式权限最高，通常能绕过浏览器对“必须由用户手势触发”的限制
			if (typeof GM_setClipboard === 'function') {
				try {
					GM_setClipboard(text, "text");
					return true;
				} catch (e) {
					base.console.error('无法复制内容到剪贴板:', e);
				}
			}

			// 尝试异步的 GreaseMonkey-Compatible-Manager API
			if (typeof GM !== 'undefined' && GM.setClipboard) {
				try {
					await GM.setClipboard(text, "text");
					return true;
				} catch (e) {
					base.console.error('无法复制内容到剪贴板:', e);
				}
			}

			// 尝试现代原生 Clipboard API
			// 注意：此 API 通常要求在安全上下文 (HTTPS) 下运行
			if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
				try {
					await navigator.clipboard.writeText(text);
					return true;
				} catch (e) {
					base.console.error('无法复制内容到剪贴板:', e);
				}
			}

			// 传统 execCommand('copy')
			// 虽然被标记为废弃，但在旧浏览器或非 HTTPS 环境下依然是最稳妥的垫片
			try {
				const textArea = document.createElement("textarea");
				textArea.value = text;

				// 防止页面跳动
				textArea.style.position = "fixed";
				textArea.style.left = "-9999px";
				textArea.style.top = "0";

				document.body.appendChild(textArea);
				textArea.focus();
				textArea.select();

				const successful = document.execCommand('copy');
				document.body.removeChild(textArea);

				if (successful) return true;
			} catch (e) {
				base.console.error('无法复制内容到剪贴板:', e);
			}

			return false;
		},

		/**
		 * Base64-URI 编码处理
		 * @author 油小猴
		 * @author hmjz100
		 * @description 自动执行 URI 兼容性编码转换
		 * @param {String} str - 待编码的字符串
		 * @returns {String} Base64 编码结果字符串
		 */
		encodeBase(str) {
			try { str = encodeURIComponent(str) } catch { }
			try { str = unescape(str) } catch { }
			try { str = btoa(str) } catch { }
			return str;
		},

		/**
		 * Base64-URI 解码处理
		 * @author 油小猴
		 * @author hmjz100
		 * @description 自动执行 URI 兼容性解码转换
		 * @param {String} str - Base64 编码字符串
		 * @returns {String} 解码后的原始字符串
		 */
		decodeBase(str) {
			try { str = decodeURIComponent(str) } catch { }
			try { str = atob(str) } catch { }
			try { str = escape(str) } catch { }
			try { str = decodeURIComponent(str) } catch { }
			return str;
		},

		/**
		 * 数字补零格式化
		 * @author hmjz100
		 * @description 对 1-9 的数字自动补前导零
		 * @param {Number} i - 待格式化的数字
		 * @returns {String} 格式化后的字符串（如"05"）
		 */
		timeFormat(i) {
			if (i >= 0 && i <= 9) {
				return "0" + i;
			} else {
				return i;
			}
		},

		/**
		 * 获取文件扩展名并转为大写
		 * @author 油小猴
		 * @author chyhtz
		 * @author hmjz100
		 * @description 仅识别最后一个点之后的扩展名；无扩展名、点文件及尾点返回空字符串
		 * @param {String} name - 完整文件名
		 * @returns {String} 大写的文件扩展名（如 `TXT`）
		 */
		getExtension(name) {
			if (typeof name !== "string" || name === "" || name.startsWith(".")) return "";
			const dot = name.lastIndexOf(".");
			if (dot <= 0) return "";
			const ext = name.slice(dot + 1);
			return ext !== "" && !/[^\w]/.test(ext) ? ext.toUpperCase() : "";
		},

		/**
		 * 文件大小格式化
		 * @author hmjz100
		 * @description 自动转换单位到最合适的存储单位（如 `1.2MB`），支持 1000/1024 进制切换
		 * @param {Number} value - 文件字节大小
		 * @returns {String} 可读格式的大小描述
		 */
		sizeFormat(value = 0) {
			const sizeUnitBase = 1024
			try { value = Number(value) } catch { }
			if (typeof value === "number" && !isNaN(value) && value >= 0) {
				const units = sizeUnitBase === 1024
					? ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"]
					: ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];

				const unitNames = ["字节", "千字节", "兆字节", "吉字节", "太字节", "拍字节", "艾字节", "泽字节", "尧字节"];

				if (value === 0) return "0B(字节)";

				// 计算单位层级（取整数部分）
				const index = Math.min(
					Math.floor(Math.log(value) / Math.log(sizeUnitBase)),
					units.length - 1
				);

				const size = value / Math.pow(sizeUnitBase, index);
				const formattedSize = size % 1 === 0 ? size.toFixed(0) : size.toFixed(2);

				return `${formattedSize}${unitNames[index]}(${units[index]})`;
			}
			return "";
		},

		/**
		 * 将剩余时间（秒）格式化为可读的时间字符串
		 *
		 * @param {Number} remainingTimeSeconds 剩余总秒数（支持小数）
		 * @returns {String} 格式化后的时间字符串，包含以下可能格式：
		 *   - "X天 HH时:MM分:SS秒"（超过1天）
		 *   - "HH时:MM分:SS秒"（超过1小时）
		 *   - "MM分:SS秒"（超过1分钟）
		 *   - "SS秒"（1分钟内）
		 *   - "计算中..."（无效输入时）
		 *
		 * @example
		 * formatRemainingTime(86400) // "1天 00时:00分:00秒"
		 * formatRemainingTime(3661.5) // "01时:01分:01秒"
		 * formatRemainingTime(0) // "即将完成"
		 * formatRemainingTime(-5) // "计算中..."
		 * formatRemainingTime(NaN) // "计算中..."
		 */
		rtimeFormat(remainingTimeSeconds) {
			if (!Number.isFinite(remainingTimeSeconds) || remainingTimeSeconds < 0) {
				return "计算中...";
			}
			const remainingDays = Math.floor(remainingTimeSeconds / (60 * 60 * 24));
			remainingTimeSeconds %= (60 * 60 * 24);
			const remainingHours = Math.floor(remainingTimeSeconds / (60 * 60));
			remainingTimeSeconds %= (60 * 60);
			const remainingMinutes = Math.floor(remainingTimeSeconds / 60);
			const remainingSeconds = Math.floor(remainingTimeSeconds % 60);
			if (remainingDays > 0) {
				return `${remainingDays}天 ${base.timeFormat(remainingHours)}时:${base.timeFormat(remainingMinutes)}分:${base.timeFormat(remainingSeconds)}秒`;
			} else if (remainingHours > 0) {
				return `${base.timeFormat(remainingHours)}时:${base.timeFormat(remainingMinutes)}分:${base.timeFormat(remainingSeconds)}秒`;
			} else if (remainingMinutes > 0) {
				return `${base.timeFormat(remainingMinutes)}分:${base.timeFormat(remainingSeconds)}秒`;
			} else if (remainingSeconds > 0) {
				return `${remainingSeconds}秒`;
			} else {
				return "0秒";
			}
		},

		/**
		 * 文件列表排序
		 * @author 油小猴
		 * @author hmjz100
		 * @description 按中文拼音顺序对文件数组进行排序
		 * @param {Array} arr - 包含文件对象的数组
		 * @param {String} arr[].filename - 文件名属性（兼容 server_filename）
		 */
		sortByName(arr) {
			arr.sort(() => {
				return (a, b) => {
					const p1 = a.filename ? a.filename : a.server_filename;
					const p2 = b.filename ? b.filename : b.server_filename;
					return p1.localeCompare(p2, "zh-CN");
				};
			});
		},

		/**
		 * 文件名安全处理
		 * @author 油小猴
		 * @description 替换非法字符为下划线
		 * @param {String} name - 原始文件名
		 * @returns {String} 修正后的安全文件名
		 */
		fixFilename(name) {
			const replace = /[!?&|`"'*\/:<>\\]/g
			return name.replace(replace, "_");
		},

		/**
		 * Cookie 标准化
		 * @author hmjz100
		 * @description 将 Cookie 或 Set-Cookie 解析为统一的键值对对象
		 * @param {String|Array} input - Cookie 字符串或数组
		 * @param {String} type - 头部键名（如 'cookie' 或 'set-cookie'）
		 * @returns {Object} 解析后的键值对对象
		 */
		standCookies(input, type = 'cookie') {
			if (!input) return {};
			const cookies = {};
			const lines = Array.isArray(input) ? input : [input];
			const isSetCookie = type.includes('set-cookie');
			// 拆分可能被逗号合并的多个 Cookie 块
			const blocks = lines.flatMap(line => line.split(','));
			blocks.forEach(block => {
				const parts = block.split(';');
				if (isSetCookie) {
					// Set-Cookie，第一项永远是真实的 Cookie 名值对
					const mainPair = parts[0].trim();
					if (!mainPair.includes('=')) return;
					const [key, ...valueParts] = mainPair.split('=');
					const trimmedKey = key.trim();
					// 兜底，排除极少数非标准后端把控制属性写在开头的情况
					if (/^(path|domain|expires|max-age|samesite|secure|httponly)$/i.test(trimmedKey)) return;
					cookies[trimmedKey] = valueParts.join('=').trim();
				} else {
					// 普通 Cookie，每一个分号隔开的都是真实的键值对
					parts.forEach(part => {
						if (!part.includes('=')) return;
						const [key, ...valueParts] = part.split('=');
						cookies[key.trim()] = valueParts.join('=').trim();
					});
				}
			});
			return cookies;
		},
		/**
		 * 头标准化
		 * @author hmjz100
		 * @description 标准化头键名（大驼峰），同名键转数组，Cookie 类头部格式化为对象
		 * @param {String|Object} headers - 请求头文本或对象
		 * @param {Boolean} withServer - 是否添加默认头字段
		 * @param {Boolean} withOrigin - 是否添加来源头字段
		 * @param {Boolean} withCookie - 是否格式化 Cookie 字段
		 * @returns {Object} 标准化后的 Headers
		 */
		escapeHTML(value) {
			return $("<span>").text(String(value ?? "")).html().replaceAll('"', "&quot;").replaceAll("'", "&#39;");
		},

		standHeaders(headers = {}, withServer = true, withOrigin = true, withCookie = false) {
			if (!headers) return {};
			// 统一数据源，转换为纯粹的键值数组 [ [key, value], [key, value] ]
			const pairs = [];
			if (typeof headers === 'string') {
				headers.split(/[\r\n]+/).forEach(line => {
					if (!line.includes(':')) return;
					const [key, ...valParts] = line.split(':');
					pairs.push([key, valParts.join(':')]);
				});
			} else {
				for (const key in headers) {
					const val = headers[key];
					// 如果值是纯对象（非数组），转字符串
					const value = (typeof val === 'object' && !Array.isArray(val)) ? JSON.stringify(val) : val;
					pairs.push([key, value]);
				}
			}
			const newHeaders = {};
			// 处理大驼峰转换和同名键合并
			pairs.forEach(([key, value]) => {
				const normKey = key.trim().toLowerCase().split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join("-");
				const valStr = typeof value === 'string' ? value.trim() : value;
				if (newHeaders[normKey]) {
					newHeaders[normKey] = [].concat(newHeaders[normKey], valStr);
				} else {
					newHeaders[normKey] = valStr;
				}
			});
			// 格式化 Cookie 属性
			if (withCookie) for (const key in newHeaders) if (key.toLowerCase().includes('cookie')) newHeaders[key] = this.standCookies(newHeaders[key], key.toLowerCase());
			return withServer ? {
				"Accept": "*/*",
				"User-Agent": navigator.userAgent,
				...(withOrigin ? { "Origin": location.origin, "Referer": `${location.origin}/` } : {}),
				...newHeaders
			} : newHeaders;
		},

		/**
		 * Blob 文件下载
		 * @author 油小猴
		 * @description 通过创建临时地址实现文件下载
		 * @param {Blob} blob - 要下载的 Blob 对象
		 * @param {String} filename - 下载时提示保存的文件名
		 */
		blobDownload(blob, filename) {
			if (blob instanceof Blob) {
				const url = URL.createObjectURL(blob);
				const a = document.createElement("a");
				a.href = url;
				a.download = filename;
				a.rel = "noopener"
				a.click();
				URL.revokeObjectURL(url);
			}
		},

		/**
		 * 可跨域 xmlhttpRequest 请求
		 * @author hmjz100
		 * @description 封装 `GreaseMonkey-Compatible_xmlhttpRequest` 实现的跨域请求，与原始函数参数相同，支持回调和 await 两种用法
		 * @param {Object} option - 请求配置对象
		 * @returns {XMLHttpRequest|Promise} 请求对象实例或 Promise
		 */
		xmlHttpRequest(option) {
			const xmlHttpRequest = (typeof GM_xmlhttpRequest === "function") ? GM_xmlhttpRequest : (typeof GM?.xmlHttpRequest === "function") ? GM.xmlHttpRequest : null;
			if (!xmlHttpRequest || base.isType(xmlHttpRequest) !== "function") throw new Error("GreaseMonkey 兼容 XMLHttpRequest 不可用。");
			return xmlHttpRequest({ withCredentials: true, ...option });
		},

		/**
		 * 发送 POST 请求
		 * @author 油小猴
		 * @author hmjz100
		 * @description 一般用于请求 API，支持智能格式化数据、智能编码请求数据
		 * @param {String} url - 请求地址
		 * @param {Object|String} data - 请求数据
		 * @param {Object} headers - 请求头配置
		 * @param {String} [type="json"] - 响应类型（支持 `json`, `blob` 等）
		 * @param {Boolean} [withOrigin=true] - 是否携带跨域信息
		 * @param {Boolean} [full=false] - 是否返回完整请求信息
		 * @returns {Promise} 包含响应数据的 `Promise` 对象
		 */
		async post(url, data, headers, type = "json", withOrigin = true, full = false) {
			if (this.isType(data) === "object" || this.isType(data) === "array") {
				data = JSON.stringify(data);
			}
			headers = this.standHeaders(headers, true, withOrigin);
			headers = { "Accept": "*/*,application/json;charset=utf-8", ...headers };
			let request
			const promise = new Promise((resolve, reject) => {
				request = base.xmlHttpRequest({
					method: "POST", url, headers, data, responseType: type, anonymous: false,
					onload: (res) => {
						// 转换 Headers 到 Object
						const rawHeaders = res.responseHeaders || (request?.getAllResponseHeaders?.() || "") || "";
						res.responseHeaders = base.standHeaders(typeof rawHeaders === 'string' ? rawHeaders.trim() : "", false, false, true);

						if (type === "blob") {
							resolve(res);
							return;
						}

						// 尝试解析响应
						if (type === "json") {
							res.responseDecode = res.responseText;
							try { res.responseDecode = atob(res.responseDecode) } catch { }
							try { res.responseDecode = escape(res.responseDecode) } catch { }
							try { res.responseDecode = decodeURIComponent(res.responseDecode) } catch { }
							try { res.responseDecode = JSON.parse(res.responseDecode) } catch { }
							if (res.responseDecode === res.responseText) res.responseDecode = null;
							if (this.isType(res.response) === "object") res.responseDecode = res.response;
						}

						resolve(full ? res : res.responseDecode ?? res.response ?? res.responseText);
					},
					onerror: (error) => {
						let msg = "请求失败";
						if (error && typeof error === "object") msg += ": " + JSON.stringify(error, null, 2);

						reject(new Error(msg));
					}
				});
			});
			if (request) {
				const methods = Object.getOwnPropertyNames(request).filter(key => typeof request[key] === 'function' && !promise.hasOwnProperty(key) && !['then', 'catch', 'finally'].includes(key)); // 自动收集 request 上的函数属性进行绑定，并能智能排除 Promise 原生方法
				methods.forEach(method => { promise[method] = (...args) => request[method](...args); }); // 动态绑定到 Promise
			}
			return promise;
		},

		/**
		 * 发送 GET 请求
		 * @author 油小猴
		 * @author hmjz100
		 * @description 一般用于请求 API，支持智能格式化数据
		 * @param {String} url - 请求地址
		 * @param {Object} headers - 请求头配置
		 * @param {String} [type="json"] - 响应类型
		 * @param {Boolean} [withOrigin=true] - 是否携带跨域信息
		 * @returns {Promise} 包含响应数据的 `Promise` 对象
		 */
		async get(url, headers, type = "json", withOrigin = true) {
			headers = this.standHeaders(headers, true, withOrigin);
			let request
			const promise = new Promise((resolve, reject) => {
				request = base.xmlHttpRequest({
					method: "GET", url, headers, responseType: type, anonymous: false,
					onload: (res) => {
						// 转换 Headers 到 Object
						const rawHeaders = res.responseHeaders || (request?.getAllResponseHeaders?.() || "") || "";
						res.responseHeaders = base.standHeaders(typeof rawHeaders === 'string' ? rawHeaders.trim() : "", false, false, true);

						if (type === "blob") {
							resolve(res);
							return;
						}

						// 尝试解析响应
						if (type === "json") {
							res.responseDecode = res.responseText;
							try { res.responseDecode = JSON.parse(res.responseDecode) } catch { }
							if (res.responseDecode === res.responseText) res.responseDecode = null;
							if (this.isType(res.response) === "object") res.responseDecode = res.response;
						}

						resolve(res.responseDecode ?? res.response ?? res.responseText);
					},
					onerror: (error) => {
						let msg = "请求失败";
						if (error && typeof error === "object") msg += ": " + JSON.stringify(error, null, 2);

						reject(new Error(msg));
					}
				});
			});
			if (request) {
				const methods = Object.getOwnPropertyNames(request).filter(key => typeof request[key] === 'function' && !promise.hasOwnProperty(key) && !['then', 'catch', 'finally'].includes(key)); // 自动收集 request 上的函数属性进行绑定，并能智能排除 Promise 原生方法
				methods.forEach(method => { promise[method] = (...args) => request[method](...args); }); // 动态绑定到 Promise
			}
			return promise;
		},
		/**
		 * 发送 HEAD 请求
		 * @author hmjz100
		 * @description 用于获取请求地址返回的请求头，支持智能降级为轻量 GET (`Range: bytes=0-0`、`HEADERS_RECEIVED`)，返回结构化响应头
		 * @param {String} url - 请求地址
		 * @param {Object} headers - 请求头配置
		 * @param {Boolean} usingGET - 是否使用 GET
		 * @returns {Promise} 包含响应数据的 `Promise` 对象
		 */
		async head(url, headers, usingGET) {
			headers = this.standHeaders({ ...headers, "Cache-Control": "no-cache", "Pragma": "no-cache", "If-Modified-Since": "0" });
			return new Promise((resolve, reject) => {
				const method = usingGET ? "Get" : "Head";
				let _aborted = false;
				const request = base.xmlHttpRequest({
					method: method.toUpperCase(), url, headers, anonymous: false, nocache: true, revalidate: true,
					onload(res) {
						if (!_aborted) {
							// 转换 Headers 到 Object
							const rawHeaders = res.responseHeaders || (request?.getAllResponseHeaders?.() || "") || "";
							res.responseHeaders = base.standHeaders(typeof rawHeaders === 'string' ? rawHeaders.trim() : "", false, false, true);


							// 如果：没用 GET & 没回 Range & 非成功返回 --> 用 HEADERS_RECEIVED 适配
							if (!usingGET && !res.responseHeaders.hasOwnProperty("Range") && !(res.status >= 200 && res.status < 400)) {
								base.head(res.finalUrl, { ...headers, Range: "bytes=0-0" }, true).then(resolve).catch(reject);
								return;
							}

							resolve(res);
						}
					},
					onreadystatechange(res) {
						if (res.readyState === 2) { // HEADERS_RECEIVED
							_aborted = true;
							if (request && request.abort) request.abort(); // 主动停止接收数据，适配某些不给用 HEAD 请求又不肯 range 头部的后端

							// 转换 Headers 到 Object
							const rawHeaders = res.responseHeaders || (request?.getAllResponseHeaders?.() || "") || "";
							res.responseHeaders = base.standHeaders(typeof rawHeaders === 'string' ? rawHeaders.trim() : "", false, false, true);


							if (!usingGET && !res.responseHeaders.hasOwnProperty("Range") && !(res.status >= 200 && res.status < 400)) {
								base.head(res.finalUrl, { ...headers, Range: "bytes=0-0" }, true).then(resolve).catch(reject);
								return;
							}

							resolve(res);
						}
					},
					onerror(error) {
						if (!_aborted) {

							reject(error);
						}
					}
				});
			});
		},

		/**
		 * 获取最终重定向
		 * @author 油小猴
		 * @author hmjz100
		 * @description 使用 GET、Head，智能追踪 HTTP 30x 重定向，返回最终访问地址
		 * @param {String} url - 初始请求地址
		 * @param {Object} headers - 请求头配置
		 * @param {Boolean} usingGET - 是否使用 GET
		 * @param {Boolean} returnURL - 是否只返回地址而不是 res
		 * @returns {Promise<String>} 最终地址
		 */
		getFinal(url, headers = {}, usingGET = false, returnURL = true) {
			return this.head(url, headers, usingGET)
				.then(res => {
					if (!res.finalUrl) throw res;
					if (res.status == 204 && res.statusText === "IDM") throw res;

					// 如果是重定向，递归调用
					if (res.status >= 300 && res.status < 400) {
						return this.getFinal(res.finalUrl, headers, usingGET, returnURL);
					}

					// 返回最终结果
					return returnURL ? res.finalUrl : res;
				})
				.catch(err => {
					throw err;
				});
		},

		/**
		 * 下载文件
		 * @author hmjz100
		 * @description 发送 GET 请求，一般用于文件下载，支持进度监控、自动重试、断点续传、非断回退
		 * @param {String} url - 请求地址
		 * @param {Object} headers - 请求头配置
		 * @param {Number} [size=0] - 响应类型
		 * @param {Object} [extra] - 附加参数（必须 `name`、`index`、`size` 属性；可选 `thread`、`retry` 属性）
		 * @returns {Promise} 包含响应数据的 `Promise` 对象
		 */
		async download(url, headers, extra) {
			headers = this.standHeaders(headers);
			// 初始化全局共享状态
			this.download.active = this.download.active || 0; // 全局活跃线程数
			this.download.taskCount = this.download.taskCount || 0; // 当前正在运行的 download 任务数
			const global_maxThreads = 30; // 整个允许的最大并发数

			if (!extra || !extra.index || !extra.name || !extra.size) throw new Error("extra 缺少内容。");

			const status = {
				aborted: false,
				requests: new Set(),
				results: [],
				active: 0,
				maxSpeed: 0,
				lastSampleTime: Date.now(),
				lastSampleLoaded: 0,
				currentSpeed: 0,
				totalLoaded: 0
			};

			const promise = new Promise((resolve, reject) => {
				(async () => {
					this.download.taskCount++; // 任务进入

					try {
						const finalHead = await base.getFinal(url, headers, false, false).catch(reject);
						if (!finalHead) return;
						url = finalHead.finalUrl;

						const responseHeaders = finalHead.responseHeaders;
						let size = parseInt(extra.size || responseHeaders?.["Content-Length"] || 0, 10);
						if (responseHeaders?.["Content-Range"]) {
							size = parseInt((responseHeaders["Content-Range"]?.match(/\/(\d+)$/)?.[1] || size), 10); // bytes 0-0/[xxx]
						}
						if (Math.abs(size - extra.size) > 1024) reject(finalHead); // 大小相差太大，舍弃

						if (!status.aborted && typeof extra?.onProgress === "function") extra.onProgress({
							progress: 0,
							loaded: 0,
							total: size,
							speed: 0,
							speedText: `${base.sizeFormat(0)}/s`,
							etaText: base.rtimeFormat(NaN)
						});

						if (!(finalHead.status >= 200 && finalHead.status < 400)) return reject(finalHead);
						if (finalHead.status == 204 && finalHead.statusText === "IDM") return reject(finalHead);

						const supportRange = finalHead.status == 206 && (responseHeaders?.["Accept-Ranges"]?.includes("bytes") || responseHeaders?.["Content-Range"]?.includes("bytes"));

						if (!!supportRange || size > 0) {

							const maxRetry = extra.retry || 10;
							let index = 0;
							let offset = 0;

							const worker = async () => {
								const minChunk = extra.minChunk || 128 * 1024; // 最小 128KB，避免过度碎片化
								const absoluteMaxChunk = extra.maxChunk || 30 * 1024 * 1024; // 放宽最大限制到 30MB

								// 初始探测块大小：从较小的基准开始（例如 256KB）
								let chunk = Math.min(256 * 1024, absoluteMaxChunk);

								while (offset < size && !status.aborted) {
									// 如果全局线程满了，且当前任务已经抢到了 1 条以上的线程，则 “让路” 给后来的任务
									const fairShare = Math.max(1, Math.floor(global_maxThreads / this.download.taskCount));
									while (!status.aborted && this.download.active >= global_maxThreads && status.active >= fairShare) {
										await new Promise(r => setTimeout(r, 200));
									}

									if (status.aborted || offset >= size) break;

									const _index = index++;
									const start = offset;
									const end = Math.min(start + chunk - 1, size - 1);
									const _size = end - start + 1;
									offset += _size;

									let attempt = 0;
									let success = false;
									let duration = 0.1; // 默认防除 0
									let resData;

									while (attempt <= maxRetry && !status.aborted && !success) {
										status.active++;
										this.download.active++;

										try {
											let startTime = Date.now();
											let lastLoaded = 0;

											resData = await new Promise((s, j) => {
												const xhr = base.xmlHttpRequest({
													method: "GET", url, headers: { ...headers, "Range": `bytes=${start}-${end}` }, responseType: "arraybuffer", anonymous: false,
													onloadstart() {
														startTime = Date.now(); // 拿到首字节开始为当前块计时
													},
													onprogress: (progress) => {
														const delta = progress.loaded - lastLoaded;
														status.totalLoaded += delta; // 累加到全局已存载
														lastLoaded = progress.loaded;

														const now = Date.now();
														const sampleDuration = (now - status.lastSampleTime) / 1000;

														// 采样频率控制
														if (sampleDuration >= 0.5) {
															const instantSpeed = (status.totalLoaded - status.lastSampleLoaded) / sampleDuration;

															// 平滑处理速度 (EMA)
															status.currentSpeed = status.currentSpeed === 0
																? instantSpeed
																: status.currentSpeed * 0.4 + instantSpeed * 0.6;

															// 计算剩余时间 (ETA)
															const remainSize = size - status.totalLoaded;
															const etaSeconds = status.currentSpeed > 0 ? remainSize / status.currentSpeed : 0;

															// 更新采样锚点
															status.lastSampleTime = now;
															status.lastSampleLoaded = status.totalLoaded;

															// 回传给业务层
															if (!status.aborted && typeof extra?.onProgress === "function") extra.onProgress({
																progress: size > 0 ? Math.min(100, status.totalLoaded * 100 / size) : 0,
																loaded: status.totalLoaded,
																total: size,
																speed: status.currentSpeed,
																speedText: `${base.sizeFormat(status.currentSpeed)}/s`,
																etaText: base.rtimeFormat(etaSeconds)
															});
														}
													},
													onload: (load) => {
														status.requests.delete(xhr);
														if (load.status == 204 && load.statusText === "IDM") return j(load);
														if (load.status >= 200 && load.status < 300) s(load.response);
														else j(load);
													},
													onerror: (error) => {
														status.requests.delete(xhr);
														j(error);
													}
												});
												status.requests.add(xhr);
											});

											duration = (Date.now() - startTime) / 1000 || 0.05;
											status.results.push({ index: _index, data: resData });
											success = true;

										} catch (e) {
											// 发生错误通常是断流，强制将下一次计算的 chunk 缩小一半，避免死磕
											chunk = Math.max(minChunk, Math.floor(chunk * 0.5));

											await new Promise(r => {
												const timer = setTimeout(r, 1000 * attempt);
												if (status.aborted) {
													clearTimeout(timer);
													r();
												}
											});
											attempt++;
											if (attempt > maxRetry) throw e;
										} finally {
											status.active--;
											this.download.active--;
										}
									}

									if (success) {
										// 动态比例探测
										const speed = _size / duration; // 当前块测算速度 (Bytes/s)
										const targetDuration = extra.duration || 2.0; // 目标：希望每个块耗时 2 秒钟下载完

										// 根据当前真实速度，推算如果要恰好耗时 2 秒，下一个块应该多大
										let nextOptimalChunk = speed * targetDuration;

										// 涨跌幅限制，防止网络突发波动导致 chunk 暴增或暴跌
										// 一次最多涨 2 倍，最多跌至 1/3
										nextOptimalChunk = Math.min(nextOptimalChunk, chunk * 2.0);
										nextOptimalChunk = Math.max(nextOptimalChunk, chunk * 0.33);

										// 平滑滤波：历史值占 40%，新预测占 60% (倾向于较快响应网络变化)
										chunk = Math.floor(chunk * 0.4 + nextOptimalChunk * 0.6);

										// 最终安全边界钳制
										chunk = Math.max(minChunk, Math.min(absoluteMaxChunk, chunk));

										// 记录最高速度
										status.maxSpeed = Math.max(status.maxSpeed, speed);
									}
								}
							};

							// 启动当前任务的并发线程，单任务最高 3 个
							const maxThreads = Math.min(extra.thread || 3, global_maxThreads);
							await Promise.all(Array(maxThreads).fill(0).map(worker));

							if (status.aborted) return;
							if (!status.aborted && typeof extra?.onProgress === "function") extra.onProgress({
								progress: 100,
								loaded: size,
								total: size,
								speed: 0,
								speedText: `${base.sizeFormat(0)}/s`,
								etaText: base.rtimeFormat(0)
							});

							await new Promise(resolve => setTimeout(resolve, 0));
							status.results.sort((a, b) => a.index - b.index);

							// 分段提取数据
							async function getBlobData(results) {
								const dataList = [];
								const batchSize = 100; // 每处理 100 个分块释放一次主线程
								for (let i = 0; i < results.length; i++) {
									dataList.push(results[i].data);
									if (i % batchSize === 0) {
										await new Promise(resolve => setTimeout(resolve, 0));
									}
								}
								return dataList;
							};

							const finalData = await getBlobData(status.results);
							status.results = null; // 释放内存引用

							resolve({
								status: 200,
								statusText: "Ok!",
								readyState: 4,
								response: new Blob(finalData),
								finalUrl: url
							});
						} else {
							// 不支持 Range，回退
							const xhr = base.xmlHttpRequest({
								method: "GET", url, headers, responseType: "blob", anonymous: false,
								onprogress: (progress) => {
									if (status.aborted) return;

									// 同步全局已存载量，单线程模式下 progress.loaded 就是已存载的总量
									status.totalLoaded = progress.loaded;

									// 频率控制
									const now = Date.now();
									const sampleDuration = (now - (status.lastSampleTime || now)) / 1000;

									if (sampleDuration >= 0.5 || !status.lastSampleTime) {
										// 计算瞬时速度
										const instantSpeed = (status.totalLoaded - (status.lastSampleLoaded || 0)) / (sampleDuration || 1);

										// 平滑处理速度 (EMA)
										status.currentSpeed = !status.currentSpeed
											? instantSpeed
											: status.currentSpeed * 0.4 + instantSpeed * 0.6;

										// 计算剩余时间 (ETA)
										const total = progress.total || size; // 优先用服务器返回的 total
										const remainSize = total - status.totalLoaded;
										const etaSeconds = status.currentSpeed > 0 ? remainSize / status.currentSpeed : 0;

										// 更新采样锚点
										status.lastSampleTime = now;
										status.lastSampleLoaded = status.totalLoaded;

										// 回传给业务层
										if (typeof extra?.onProgress === "function") {
											extra.onProgress({
												progress: (status.totalLoaded * 100 / total),
												loaded: status.totalLoaded,
												total: total,
												speed: status.currentSpeed,
												speedText: `${base.sizeFormat(status.currentSpeed)}/s`,
												etaText: base.rtimeFormat(etaSeconds)
											});
										}
									}
								},
								onload: (load) => {
									if (status.aborted) return;
									if (typeof extra?.onProgress === "function") extra.onProgress({
										progress: 100,
										loaded: size,
										total: size,
										speed: 0,
										speedText: `${base.sizeFormat(0)}/s`,
										etaText: base.rtimeFormat(0)
									});
									resolve(load);
								},
								onerror: (error) => reject(error)
							});
							status.requests.add(xhr);
						}
					} catch (e) {
						status.aborted = true;
						reject(e);
					} finally {
						this.download.taskCount--; // 无论成功失败，任务退出
					}
				})();
			});

			promise.abort = () => {
				status.aborted = true;
				status.requests.forEach(xhr => xhr?.abort?.());
				status.requests.clear();
				status.results = null;
			};

			if (extra.index) temp.request[extra.index] = promise;
			return promise;
		},

		/**
		 * Aria2 RPC 服务测试
		 * @author hmjz100
		 * @description 验证 `JSON-RPC` 接口可用性
		 * @param {String} domain - 服务域名
		 * @param {String} port - 服务端口
		 * @param {String} path - RPC 路径
		 * @param {String} token - 认证令牌
		 * @returns {Promise<"success"|"fail">} 连接状态结果
		 */
		async testConnectToAria2(domain, port, path, token) {
			return new Promise((resolve) => {
				const rpc = { domain, port, path, token };
				const url = `${rpc.domain}:${rpc.port}${rpc.path}`;
				const rpcData = {
					id: new Date().getTime(),
					jsonrpc: "2.0",
					method: "aria2.getVersion",
					params: [`token:${rpc.token}`]
				};
				base.xmlHttpRequest({
					method: "POST", url, headers: {}, data: JSON.stringify(rpcData), responseType: "json", anonymous: false,
					onload(res) {
						resolve(res.status === 200 && res.response?.result?.version ? "success" : "fail");
					},
					onerror() {
						resolve("fail");
					},
				});
			});
		},

		/**
		 * AB Download Manager RPC 服务测试
		 * @author hmjz100
		 * @description 验证 `JSON-RPC` 接口可用性
		 * @param {String} domain - 服务域名
		 * @param {String} port - 服务端口
		 * @returns {Promise<"success"|"fail">} 连接状态结果
		 */
		async testConnectToABDM(domain, port) {
			return new Promise((resolve) => {
				const rpc = { domain, port };
				const url = `${rpc.domain}:${rpc.port}/ping`;
				base.xmlHttpRequest({
					method: "POST", url, headers: {}, data: new Date().getTime(), responseType: "text", anonymous: false,
					onload(res) {
						if (!res.response || res.response !== "pong") return resolve("fail");
						resolve("success");
					},
					onerror() {
						resolve("fail");
					},
				});
			});
		},

		/**
		 * 重置请求相关数据
		 * @author 油小猴
		 * @description 中止所有进行中的请求，清除进度记录和定时器
		 */
		_resetAllData(keepFiles = false) {
			if (!keepFiles) temp.files = [];
			if (Object.keys(temp.request).length > 0) Object.keys(temp.request).forEach(key => {
				(temp.request[key]).abort();
			});
			temp.request = {};
			temp.downing = {};
		},

		/**
		 * 重置请求相关数据
		 * @author 油小猴
		 * @description 中止指定的进行中的请求，清除进度记录和定时器
		 */
		_resetData(i) {
			temp.request[i] && temp.request[i].abort();
			delete temp.downing[i];
		},

		/**
		 * 将对象转换为 URL 编码字符串
		 * @author 油小猴
		 * @description 递归处理嵌套数组，自动进行 URI 编码
		 * @param {Object} obj - 待转换的键值对对象
		 * @returns {String} URL 编码格式字符串（如`key1=value1&key2=value2`）
		 */
		stringify(obj) {
			let str = "";
			for (const key in obj) {
				if (obj.hasOwnProperty(key)) {
					const value = obj[key];
					if (Array.isArray(value)) {
						for (let i = 0; i < value.length; i++) {
							str += encodeURIComponent(key) + "=" + encodeURIComponent(value[i]) + "&";
						}
					} else {
						str += encodeURIComponent(key) + "=" + encodeURIComponent(value) + "&";
					}
				}
			}
			return str.slice(0, -1); // 去掉末尾的 "&"
		},


		/**
		 * 将任意对象转换为字符串
		 * @author hmjz100
		 * @description 能够处理各种类型，返回可读字符串
		 * @param {Object} obj - 待转换的值
		 * @returns {String} 字符串表示
		 */
		toString(value) {
			const seen = new WeakSet();
			const type = base.isType(value);

			if (type === "string") return value;
			if (type === "null" || type === "undefined") return String(value);
			if (type === "symbol" || type === "bigint") return String(value);
			if (type === "error") return `${value.name}: ${value.message}\n${value.stack || ""}`.trim();

			try {
				return JSON.stringify(value, (key, val) => {
					const t = base.isType(val);

					switch (t) {
						case "undefined": return "[undefined]";
						case "bigint": return `${val}n`;
						case "symbol": return String(val);
						case "function": return `[Function${val.name ? `: ${val.name}` : ""}]`;
						case "date": return isNaN(val) ? "Invalid Date" : val.toISOString();
						case "regexp": return String(val);
						case "map": return { "[Map]": [...val] };
						case "set": return { "[Set]": [...val] };
						case "error": return {
							name: val.name,
							message: val.message,
							stack: val.stack,
							cause: val.cause
						};
						case "arraybuffer": return [...new Uint8Array(val)];
						case "dataview": return [...new Uint8Array(val.buffer, val.byteOffset, val.byteLength)];
					}

					if (val && typeof val === "object") {
						if (seen.has(val)) return "[Circular]";
						seen.add(val);
					}

					return val;
				}, 2);
			} catch {
				try { return String(value); }
				catch { return "[Unprintable]"; }
			}
		},


		/**
		 * 动态注入样式表
		 * @author 油小猴
		 * @author hmjz100
		 * @description 支持 `样式标签` `外链CSS` 注入，提供精准的 DOM 定位和插入位置控制
		 * @param {String} id - 样式元素 ID
		 * @param {"style"|"link"} tag - 标签类型（`style` 或 `link`）
		 * @param {String} css - CSS 内容或外链 URL
		 * @param {String} [_element=".{mount}"] - 定位基准元素选择器
		 * @param {"before"|"after"|"prepend"|"append"} [position="append"] - 插入位置
		 */
		addStyle(id, tag = "style", css, _element = `.${mount}`, position = "append") {
			base.waitForKeyElements(_element, (element) => {
				//const darkrender = $(".darkreader").length > 0 && this.isType(_element) === "string" && _element.includes(mount);
				const $styleDom = $(`[${mount}="${id}"], #${id}`);
				const $style = $(`<${tag}>`, {
					rel: "stylesheet",
					[mount]: id,
					//...darkrender ? { class: "darkreader" } : {} // 根据页面是否有 Dark Reader 类名的元素来决定是否加入 Dark Reader 豁免类名
				});
				tag === "style" ? $style.html(css.trim().replace(/\t/g, "").replace(/\r\n|\n\r|\n|\r/g, "\n").replace(/\n+/g, "\n")) : $style.attr("href", css);
				if ($styleDom.length) {
					$styleDom.replaceWith($style);
				} else {
					switch (position) {
						case "before": element.before($style); break;
						case "after": element.after($style); break;
						case "prepend": element.prepend($style); break;
						case "append": default: element.append($style); break;
					}
				}
				return true; // 始终返回 true 以让 bWaitOnce=true 的观察者在首次处理后断开，避免闭包/css 文本被永久持有导致内存泄漏
			}, true);
		},

		/**
		 * 十六进制颜色转 RGBA
		 * @author hmjz100
		 * @description 支持 4 位和 8 位十六进制格式，自动解析透明度通道
		 * @param {String} hex - 十六进制颜色值（如 `#09f` 或 `#0099ffaa` ）
		 * @returns {String} RGBA 格式字符串（如 `15, 170, 255, 0.67`）
		 */
		hexToRgba(hex) {
			// 去掉 # 号
			hex = hex.replace(/^#/, "");
			// 如果是四位十六进制颜色值，转换为八位
			if (hex.length === 4) {
				hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
			}
			// 解析 RGB 分量
			const r = parseInt(hex.substring(0, 2), 16);
			const g = parseInt(hex.substring(2, 4), 16);
			const b = parseInt(hex.substring(4, 6), 16);
			let a = "";
			// 如果是八位十六进制颜色值，解析 alpha 通道
			if (hex.length === 8) {
				a = parseInt(hex.substring(6, 8), 16) / 255; // 将 alpha 值转换为 0 到 1 之间的小数
				a = "," + a
			}
			// 返回 rgba 格式字符串
			return r + ", " + g + ", " + b + a;
		},

		/**
		 * RGBA 颜色转十六进制
		 * @author hmjz100
		 * @description 支持透明度转换，自动补全缩写格式
		 * @param {String} rgba - RGBA 格式颜色值（如 `rgba(15,170,255,0.67)`）
		 * @returns {String} 十六进制颜色值（如 `#09aaffaa`）
		 */
		rgbaToHex(rgba) {
			// 去掉前缀 "rgba" 或 "rgb" 并移除空格
			rgba = rgba.replace(/^(rgba?|RGBA?)\(/, "").replace(/\s+/g, "").replace(")", "");
			// 将颜色值分割为数组
			let [r, g, b, a] = rgba.split(",");
			// 将 RGB 转换为十六进制
			r = parseInt(r).toString(16).padStart(2, "0");
			g = parseInt(g).toString(16).padStart(2, "0");
			b = parseInt(b).toString(16).padStart(2, "0");
			// 如果存在 alpha 通道，处理透明度值
			if (a !== undefined) {
				// 将 alpha 转换为 0 到 255 的十六进制
				a = Math.round(parseFloat(a) * 255).toString(16).padStart(2, "0");
				return `#${r}${g}${b}${a}`;
			}
			// 如果没有 alpha 通道，返回标准六位的十六进制颜色
			return `#${r}${g}${b}`;
		},

		/**
		 * 自适应样式颜色替换器
		 * @author hmjz100
		 * @description 支持全局样式替换和资源路径修正，处理颜色渐变过渡效果等
		 * @param {String} cssText - 原始 CSS 内容
		 * @param {String} baseURI - 资源基础路径
		 * @param {"default"|"other"} type - 替换模式（默认模式包含过渡效果）
		 * @param {Array<[String, String]>} colorMap - 颜色映射表（旧颜色 → 新颜色）
		 * @returns {String} 处理后的 CSS 内容
		 */
		adaptiveStyleOverride(cssText, baseURI, type, colorMap) {
			if (!cssText) return "";
			if (baseURI) {
				// 替换相对路径资源为绝对路径
				cssText = cssText.replace(/url\s*\(\s*(['"]?)(.*?)\1\s*\)/g, (match, quote, url) => {
					if (url && !/^(data:|https?:|\/\/)/i.test(url)) {
						try {
							const absoluteURL = new URL(url, baseURI).href;
							return `url(${absoluteURL})`;
						} catch {
							return match;
						}
					}
					return match;
				});
			}
			// 处理默认颜色列表
			config.base.dom.themes.forEach(item => {
				const oldColor = item.color;
				cssText = cssText.replace(new RegExp(base.hexToRgba(oldColor), "ig"), base.hexToRgba(temp.color));
				cssText = cssText.replace(new RegExp(oldColor, "ig"), temp.color);
			});
			// 处理 colorMap
			if (type === "other") {
				colorMap.forEach(colorPair => {
					const oldColor = colorPair[0];
					const newColor = colorPair[1];
					// 跳过旧色与新色相同的条目，否则 replace 会反复注入 transition 导致无限循环
					if (!oldColor || oldColor.toLowerCase() === (newColor || "").toLowerCase()) return;
					// 生成旧颜色的三种形式：原样、全大写、全小写
					const variants = [
						oldColor,
						oldColor.toUpperCase(),
						oldColor.toLowerCase()
					];
					// 使用 Set 去重
					const uniqueVariants = [...new Set(variants)];
					uniqueVariants.forEach(variant => {
						const regex = new RegExp(variant, "g");
						cssText = cssText.replace(regex, newColor);
					});
				});
				return cssText;
			}
			if (colorMap) {
				colorMap.forEach(colorPair => {
					const oldColor = colorPair[0];
					const newColor = colorPair[1];
					// 跳过旧色与新色相同的条目，否则 regexWithBlock 会反复注入 transition:all.2s
					// 导致 wkfe_generated_css → addStyle → 新 ColorUI 标签 → 再处理 → 无限循环与内存爆炸
					if (!oldColor || oldColor.toLowerCase() === (newColor || "").toLowerCase()) return;
					// 生成三种形式
					const variants = [
						oldColor,
						oldColor.toUpperCase(),
						oldColor.toLowerCase()
					];
					const uniqueVariants = [...new Set(variants)];
					if (oldColor.includes("#")) {
						// 替换带属性块的情况（添加 transition）
						uniqueVariants.forEach(variant => {
							const regexWithBlock = new RegExp(variant + "(.*?)}", "gi");
							cssText = cssText.replace(regexWithBlock, newColor + "$1; transition:all.2s}");
						});
						// 最后再统一替换剩下的
						uniqueVariants.forEach(variant => {
							cssText = cssText.replace(new RegExp(variant, "gi"), newColor);
						});
					} else {
						// 普通字符串替换
						uniqueVariants.forEach(variant => {
							cssText = cssText.replace(new RegExp(variant, "gi"), newColor);
						});
					}
				});
			}
			return cssText;
		},

		/**
		 * 自适应全局主题颜色修改器
		 * @author hmjz100
		 * @description 自动遍历并替换 `页面所有样式表` `SVG 元素` 的颜色值
		 * @param {Array<[String, String]>} colorMap - 颜色映射表
		 * @param {"default"|"other"} type - 替换模式
		 */
		adaptiveThemeOverride(colorMap, type) {
			if (!colorMap || colorMap.length === 0) return;

			// 处理动态生成的 CSS
			base.waitForKeyElements(`[${mount}^="${mount}-ColorUI-"], [id^="${mount}-ColorUI-"]`, (tag) => {
				const text = tag.text();
				const newCss = base.adaptiveStyleOverride(text, "", type, colorMap);
				if (text !== newCss) base.addStyle(tag.attr(mount) || tag.attr("id"), "style", newCss, tag[0]);
				return true;
			}, true, null, "wkfe_generated_css");

			// 普通元素行内样式
			base.waitForKeyElements(`[style]:not([${mount}^="${mount}-"],[class*="listener-"])`, ($el) => {
				const el = $el[0];
				if ($el.parent(`[class*="pl-"]`).length || el.getAttribute("data-pl-colored") === temp.color) return false;

				const style = el.getAttribute("style");
				if (style && !style.includes("data:image/svg+xml")) {
					const newStyle = base.adaptiveStyleOverride(style, "", type, colorMap);
					if (style !== newStyle) el.setAttribute("style", newStyle);
					el.setAttribute("data-pl-colored", temp.color);
				}
				return false;
			}, false, null, "wkfe_inline_style");

			// 外部样式处理
			if (!temp.colored) {
				let styleCount = 0;
				// Link 标签
				base.waitForKeyElements(`link[rel="stylesheet"]`, ($tag) => {
					const href = $tag.attr("href");
					if (!href) return;
					// 若 fetch 期间主题色已变更，则放弃本次结果，避免写入过时色覆盖新主题
					const expectedColor = temp.color;
					fetch(new URL(href, location.href).href).then(r => r.text()).then(text => {
						if (temp.color !== expectedColor) return;
						const id = `${mount}-ColorUI-` + href.replace(/[^\w]/g, "_");
						base.addStyle(id, "style", base.adaptiveStyleOverride(text, href, type, colorMap), $tag[0], "after");
					});
					return true;
				}, true, null, "wkfe_link_once");

				// Style 标签
				base.waitForKeyElements(`style:not([${mount}^="${mount}-"],[id^="swal-pub"],[class^="darkreader"])`, ($tag) => {
					const text = $tag.html();
					// 同时检查 raw-css 与 raw-color，确保主题色变更后会重新处理该 style 标签
					if ($tag.data("raw-css") === text && $tag.data("raw-color") === temp.color) return;
					$tag.data("raw-css", text);
					$tag.data("raw-color", temp.color);

					const css = base.adaptiveStyleOverride(text, "", type, colorMap);
					if (css !== text) {
						// 清理此前在当前 style 标签上挂载的 ColorUI 样式，避免 SPA 重建后残留导致内存泄漏
						const prevId = $tag.data("color-ui-id");
						if (prevId) {
							$($tag[0].parentNode).children(`[${mount}="${prevId}"]`).remove();
						}
						const id = $tag.attr(mount) || $tag.data("color-ui-id") || `${mount}-ColorUI-${styleCount++}`;
						$tag.data("color-ui-id", id);
						base.addStyle(id, "style", css, $tag[0], "after");
					}
				}, false, null, "wkfe_style_persistent");

				temp.colored = true;
			}

			const utils = {
				// 颜色替换
				replace: (val) => (val && val !== "none" && !val.startsWith("url")) ? base.adaptiveStyleOverride(val, "", type, colorMap) : val,

				// 统一处理 DataURL
				processDataUrl: (dataUrl) => {
					const isBase64 = dataUrl.includes(";base64,");
					const parts = dataUrl.split(isBase64 ? ";base64," : ",");
					if (parts.length < 2) return dataUrl;

					const raw = isBase64 ? base.decodeBase(parts[1]) : decodeURIComponent(parts[1].replace(/\\/g, ""));
					const newSvg = raw.replace(/(fill|stroke|stop-color)\s*=\s*["']([^"']+)["']/g, (m, attr, val) => {
						const newVal = utils.replace(val);
						return newVal !== val ? `${attr}="${newVal}"` : m;
					});
					return isBase64 ? `${parts[0]};base64,${base.encodeBase(newSvg)}` : `${parts[0]},${encodeURIComponent(newSvg)}`;
				}
			};

			// 处理原生 SVG 标签
			base.waitForKeyElements("svg:not(.pl-icon, [data-pl-colored])", ($svg) => {
				const el = $svg[0];
				if (el.getAttribute("data-pl-colored") === temp.color) return false;

				const targets = "path, circle, rect, ellipse, line, polyline, polygon, stop, use";
				const attrs = ["fill", "stroke", "stop-color"];

				$svg.find(targets).each((_, sub) => {
					attrs.forEach(attr => {
						const val = sub.getAttribute(attr);
						if (val) {
							const newVal = utils.replace(val);
							if (newVal !== val) sub.setAttribute(attr, newVal);
						}
					});
				});

				el.setAttribute("data-pl-colored", temp.color);
				return false;
			}, false, null, "wkfe_svg_dom");

			// 处理 DataURL SVG
			base.waitForKeyElements(`img[src*="data:image/svg+xml"], [style*="data:image/svg+xml"]`, ($el) => {
				const el = $el[0];
				if (el.getAttribute("data-pl-colored") === temp.color) return false;

				try {
					if (el.tagName === "IMG") {
						const src = el.getAttribute("src");
						const newSrc = utils.processDataUrl(src);
						if (src !== newSrc) el.setAttribute("src", newSrc);
					} else {
						const style = el.getAttribute("style");
						const newStyle = style.replace(/url\((['"]?)(data:image\/svg\+xml[^"']+)['"]?\)/g, (match, quote, data) => {
							return `url(${quote}${utils.processDataUrl(data)}${quote})`;
						});
						if (style !== newStyle) el.setAttribute("style", newStyle);
					}
					el.setAttribute("data-pl-colored", temp.color);
				} catch { }
				return false;
			}, false, null, "wkfe_svg_data");
		},

		/**
		 * 延时执行
		 * @author 油小猴
		 * @description 仅可于 `async` 函数中执行，否则无法倒计时。
		 * @param {Number} time - 等待时间（毫秒）
		 * @returns {Promise<void>} 延时完成的 `Promise`
		 */
		sleep(time) {
			return new Promise(resolve => setTimeout(resolve, time));
		},

		/**
		 * 判断版本号新旧
		 * @author hmjz100
		 * @description 该函数将版本号按 `.` 分割为数字数组，逐段比较大小。
		 * 若某段 a 的数字大于 b，则 a 更新；
		 * 若所有段均相等，则版本相等（返回 false）。
		 * @param {String} a - 待比较的版本号
		 * @param {String} b - 基准版本号（如 "1.0.9.7"）
		 * @returns {Boolean} - 若 a 比 b 更新，返回 true；否则返回 false
		 */
		isNewerVersion(a, b) {
			const partsA = a.split(".").map(Number);
			const partsB = b.split(".").map(Number);
			const maxLength = Math.max(partsA.length, partsB.length);
			for (let i = 0; i < maxLength; i++) {
				const numA = partsA[i] || 0;
				const numB = partsB[i] || 0;
				if (numA > numB) return true;
				if (numA < numB) return false;
			}
			return false;
		},

		/**
		 * 提取版本号主版本
		 * @author 油小猴
		 * @param {String} version - 完整版本号（如 `1.2.3`）
		 * @returns {String|null} 主版本号（如 `1`）或 `null`（格式错误时）
		 */
		getMajorVersion(version) {
			const [major] = (version || "").split(".");
			return /^\d+$/.test(major) ? major : null;
		},

		/**
		 * 查找 React 组件实例
		 * @author 油小猴
		 * @description 支持 Fiber 架构遍历，可指定向上查找层级
		 * @param {HTMLElement} dom - 起始 DOM 元素
		 * @param {Number} [traverseUp=0] - 向上遍历层级
		 * @returns {Object|null} React 组件实例或 `null`
		 */
		findReact(dom, traverseUp = 0) {
			const key = Object.keys(dom).find(key => {
				return key.startsWith("__reactFiber$")
					|| key.startsWith("__reactInternalInstance$");
			});
			const domFiber = dom[key];
			if (domFiber == null) return null;
			if (domFiber._currentElement) {
				let compFiber = domFiber._currentElement._owner;
				for (let i = 0; i < traverseUp; i++) {
					compFiber = compFiber._currentElement._owner;
				}
				return compFiber._instance;
			}
			const GetCompFiber = fiber => {
				let parentFiber = fiber.return;
				while (base.isType(parentFiber.type) == "string") {
					parentFiber = parentFiber.return;
				}
				return parentFiber;
			};
			let compFiber = GetCompFiber(domFiber);
			for (let i = 0; i < traverseUp; i++) {
				compFiber = GetCompFiber(compFiber);
			}
			return compFiber.stateNode || compFiber;
		},

		/**
		 * 查找 React 组件实例
		 * @author hmjz100
		 * @description 从指定根元素出发，收集所有 Vue 组件实例，支持 Vue3 / Vue2
		 * @param {HTMLElement} rootElement - 起始 DOM 元素
		 * @returns {Object[]} Vue 组件实例数组
		 */
		getVueComponents(rootElement) {
			if (!rootElement) return [];

			// ---------- Vue 3 ----------
			const vueAppHost = rootElement.__vue_app__
				? rootElement
				: rootElement.querySelector?.('[data-v-app]');
			const app = vueAppHost?.__vue_app__;
			if (app) {
				const rootVNode = app._container?._vnode || app._vnode;
				const rootComponent = rootVNode?.component || app._instance;
				const out = [];
				const seen = new Set();
				const walk = (vnode) => {
					if (!vnode || typeof vnode !== 'object' || seen.has(vnode)) return;
					seen.add(vnode);
					if (vnode.component) {
						out.push(vnode.component);
						walk(vnode.component.subTree);
					}
					if (Array.isArray(vnode.children)) vnode.children.forEach(walk);
					if (vnode.suspense) walk(vnode.suspense);
					if (Array.isArray(vnode.dynamicChildren)) vnode.dynamicChildren.forEach(walk);
				};
				if (rootComponent) {
					out.push(rootComponent);
					walk(rootComponent.subTree);
				} else if (rootVNode) {
					walk(rootVNode);
				}
				return out;
			}

			// ---------- Vue 2 ----------
			const rootVm = rootElement.__vue__;
			if (rootVm) {
				const out = [];
				const walk = (vm) => {
					if (!vm) return;
					out.push(vm);
					(vm.$children || []).forEach(walk);
				};
				walk(rootVm);
				return out;
			}

			return [];
		},

		/**
		 * 查找 React 组件实例
		 * @author hmjz100
		 * @description 查找指定 Vue 组件实例，按组件名匹配
		 * @param {String|String[]} names - 组件名，支持传入 'Foo' 或 ['Foo', 'Bar']
		 * @param {HTMLElement} rootElement - 起始 DOM 元素
		 * @param {Boolean} multiple - 是否返回多个匹配，否则仅会返回第一个匹配到的组件
		 * @returns {Object[]} Vue 组件实例数组
		 */
		findVueComponent(names, rootElement, multiple = false) {
			const matched = this.getVueComponents(rootElement).filter((c) => {
				const type = c.type;
				const name =
					(type && (type.name || type.__name)) ||
					(c.$options && c.$options.name) ||
					'';
				return Array.isArray(names) ? names.includes(name) : name === names;
			});
			return multiple ? matched : matched[0];
		},

		/**
		 * 深拷贝
		 * @author hmjz100
		 * @description 完全复制某个东西
		 */
		clone(value) {
			try {
				if (this.isType(structuredClone) === "function") return structuredClone(value);
			} catch {
				if (value === null || value === undefined) return value;
				if (typeof value !== 'object') return value;
				if (value instanceof Date) return new Date(value);
				if (value instanceof RegExp) return new RegExp(value);
				if (Array.isArray(value)) return value.map(item => base.clone(item));
				const result = {};
				for (const key in value) {
					if (Object.prototype.hasOwnProperty.call(value, key)) result[key] = base.clone(value[key]);
				}
				return result;
			}
		},

		/**
		 * 迁移旧版本配置
		 * @author hmjz100
		 * @description 将项目的旧版配置迁移到新版配置
		 */
		initConfigMigration(latest) {
			try {
				const setDeep = (obj, path, value) => {
					let current = obj;
					for (let i = 0; i < path.length - 1; i++) {
						const key = path[i];
						const nextKey = path[i + 1];
						if (!(key in current) || current[key] === null || typeof current[key] !== 'object') {
							// 根据下一个键是否为数字或数字字符串决定创建数组还是对象
							const isNextArrayIndex = typeof nextKey === "number" || /^\d+$/.test(nextKey);
							current[key] = isNextArrayIndex ? [] : {};
						}
						current = current[key];
					}
					current[path[path.length - 1]] = value;
				}
				if (latest === 1) {
					const mapping = {
						"setting_rpc_domain": ["setting_aria2_rpc", 0, "domain"],
						"setting_rpc_port": ["setting_aria2_rpc", 0, "port"],
						"setting_rpc_path": ["setting_aria2_rpc", 0, "path"],
						"setting_rpc_token": ["setting_aria2_rpc", 0, "token"],
						"setting_rpc_dir": ["setting_aria2_rpc", 0, "dir"],
						"setting_terminal_type": ["setting_curl_terminal"],
						"setting_init_code": ["setting_init", "code"],
						"setting_init_license": ["setting_init", "license"],
						"setting_init_version": ["setting_init", "version"],
						"setting_theme_color": ["setting_ui_theme", "color"],
						"setting_theme_baidu": ["setting_ui_theme", "custom", "$baidu"],
						"setting_theme_ali": ["setting_ui_theme", "custom", "$aliyun"],
						"setting_theme_mcloud": ["setting_ui_theme", "custom", "$mcloud"],
						"setting_theme_tcloud": ["setting_ui_theme", "custom", "$tcloud"],
						"setting_theme_xunlei": ["setting_ui_theme", "custom", "$xunlei"],
						"setting_theme_quark": ["setting_ui_theme", "custom", "$quark"],
						"setting_theme_uc": ["setting_ui_theme", "custom", "$uc"],
						"setting_theme_123": ["setting_ui_theme", "custom", "$123pan"]
					};

					// 用于缓存顶层对象的修改，减少 base.setValue 调用频率
					const cache = {};
					for (const oldKey in mapping) {
						let val = base.getValue(oldKey);
						if (val === undefined || val === null) continue;

						// 规范化布尔值
						if (val === "no") val = false;
						else if (val === "yes") val = true;

						const path = mapping[oldKey];
						const rootKey = path[0];

						// 初始化缓存中的根对象
						if (!cache[rootKey]) {
							cache[rootKey] = base.getValue(rootKey) || (typeof path[1] === 'number' || /^\d+$/.test(path[1]) ? [] : {});
						}

						if (path.length === 1) {
							cache[rootKey] = val;
						} else {
							// 使用优化后的路径设置工具
							setDeep(cache, path, val);
						}

						base.delValue(oldKey);
					}

					// 批量保存修改后的新配置项
					for (const rootKey in cache) {
						base.setValue(rootKey, cache[rootKey]);
					}
				}
			} catch (e) {
				base.console.error("【FluxSwift】配置迁移失败:", e);
			}
		},

		_idmHotUpdate() {
			const rawValue = base.getValue("setting_idm_rpc");
			const valueType = this.isType(rawValue);
			if (valueType === "array") {
				const defaultItem = rawValue.find(item => item.default === true);
				if (defaultItem) base.setValue("setting_idm_rpc", defaultItem.id);
			} else if (valueType === "string" && rawValue.trim().startsWith("[")) {
				try {
					const parsed = JSON.parse(rawValue);
					if (Array.isArray(parsed)) {
						const defaultItem = parsed.find(item => item.default === true);
						if (defaultItem) base.setValue("setting_idm_rpc", defaultItem.id);
					}
				} catch { }
			}
		},

		/**
		 * 初始化默认配置
		 * @author 油小猴
		 * @author hmjz100
		 * @description 创建基础配置、主题设置等存储项（仅当不存在时）
		 */
		initDefaultConfig() {
			if (base.getValue("setting_config_version") !== "1") this.initConfigMigration(1);
			this._idmHotUpdate();

			// 默认值
			const defaults = [
				{
					name: "setting_idm_rpc",
					value: "1"
				},
				{
					name: "setting_aria2_rpc",
					value: [
						{
							domain: "http://localhost",
							port: "16800",
							path: "/jsonrpc",
							token: "",
							dir: "",
							default: true
						}
					]
				},
				{
					name: "setting_bitcomet_rpc",
					value: [
						{
							domain: "http://localhost",
							port: "8080",
							path: "/panel/task_add_httpftp_result",
							authName: "",
							authPass: "",
							dir: "",
							default: true
						}
					]
				},
				{
					name: "setting_abdm_rpc",
					value: [
						{
							domain: "http://localhost",
							port: "15151",
							key: "",
							dir: "",
							default: true
						}
					]
				},
				{
					name: "setting_curl_terminal",
					value: /Mac/i.test(navigator.platform) ? "mt" : /Linux/i.test(navigator.platform) ? "lt" : "wc"
				},
				{
					name: "setting_init",
					value: { code: config.base.num, license: config.base.license, version: info.version }
				},
				{
					name: "setting_ui_theme",
					value: {
						color: "#574AB8",
						custom: {
							$baidu: true,
							$aliyun: true,
							$mcloud: true,
							$tcloud: true,
							$xunlei: true,
							$guangya: true,
							$quark: true,
							$uc: true,
							$123pan: true
						}
					}
				},
				{
					name: "setting_config_version",
					value: "1"
				}
			];

			/**
			 * 递归补充缺失字段
			 * @param {any} target 当前用户配置
			 * @param {any} source 默认配置模板
			 */
			const mergeDefaults = (target, source) => {
				// 类型不一致或 target 不存在，直接取默认值
				if (target === null || target === undefined || typeof target !== typeof source) {
					return this.clone(source);
				}

				// 处理数组：LinkSwift 的 RPC 配置多为对象数组
				if (Array.isArray(source)) {
					if (!Array.isArray(target)) return this.clone(source);

					const template = source[0];
					const result = target.map(item => mergeDefaults(item, template));

					// 补齐数组至少有一个默认激活项的逻辑
					if (template && 'default' in template && !result.some(i => i.default === true) && result.length > 0) {
						result[0].default = true;
					}
					return result;
				}

				// 处理对象
				if (typeof source === 'object' && source !== null) {
					const result = { ...target };
					for (const key in source) {
						// 跳过业务上不需要自动覆盖的敏感/私有字段
						const skipKeys = ["token", "dir", "authName", "authPass"];
						if (skipKeys.includes(key) && target[key] !== undefined) continue;

						// 特殊逻辑：不强制覆盖 default 字段（除非 target 没有）
						if (key === "default" && target[key] !== undefined) continue;

						result[key] = mergeDefaults(target[key], source[key]);
					}
					return result;
				}

				return target; // 基本类型直接返回原值
			};

			defaults.forEach(({ name, value }) => {
				const current = base.getValue(name);
				const isInvalid = current === null || current === undefined || (Array.isArray(current) && current.length === 0);

				const finalConfig = isInvalid ? this.clone(value) : mergeDefaults(current, value);
				base.setValue(name, finalConfig);
			});
		},

		fluxSettings() {
			const stored = base.getValue("fluxswift") || {};
			const port = Number(stored.port);
			return {
				only: stored.only === true,
				port: Number.isInteger(port) && port >= 1024 && port <= 65535 ? port : 17800,
				token: typeof stored.token === "string" ? stored.token : "",
				visible: Object.fromEntries(Object.keys(base.fluxMenus).map(key => [key, stored.visible?.[key] !== false]))
			};
		},

		fluxMenus: {
			api: "API 下载", curl: "cURL", aria2: "Aria2",
			bitcomet: "比特彗星", abdm: "ABDM", idm: "IDM（API 内）"
		},

		// 只接管脚本创建的工具栏。临时移出原菜单，关闭模式时恢复原节点和站点样式。
		toolbars: new WeakMap(),
		toolbar($button) {
			const root = $button[0];
			if (!base.toolbars.has(root)) {
				const menu = root.querySelector(".pl-dropdown-menu, .menu");
				if (!menu) return $button;
				const walker = document.createTreeWalker(root, 4); // SHOW_TEXT
				let label;
				while ((label = walker.nextNode())) {
					if (/下载助手|网盘助手/.test(label.data)) break;
				}
				if (!label) return $button;
				base.toolbars.set(root, {
					menu, label, original: label.data, marker: document.createComment("FluxSwift"),
					direct: !!menu.querySelector('[data-mode="fluxdown"]'),
					keyboard: !root.matches("button") && !root.querySelector("button")
				});
			}
			base.setToolbarMode(root, base.fluxSettings().only);
			return $button;
		},
		setToolbarMode(root, only) {
			const bar = base.toolbars.get(root);
			if (!bar || bar.only === only) return;
			bar.only = only;
			root.classList.toggle("fs-only", only);
			const { label, menu, original, marker, keyboard } = bar;
			if (only) {
				root.classList.remove("button-open");
				menu.replaceWith(marker);
				label.data = original.replace(/下载助手|网盘助手/, "FluxDown下载");
				if (keyboard) $(root).attr({ role: "button", tabindex: 0 });
			} else if (marker.parentNode) {
				label.data = original;
				marker.replaceWith(menu);
				if (keyboard) $(root).removeAttr("role tabindex");
			}
		},

		// 网盘会异步重建菜单，使用同一份样式控制当前和后续挂载的入口。
		applyFluxVisibility() {
			const { visible, only } = base.fluxSettings();
			base.toolbarOnly = only;
			document.querySelectorAll(".pl-button").forEach(root => base.setToolbarMode(root, only));
			const hide = only ? [".fs-settings .fs-menus", ".fs-choices", ".fs-choices + p"] : [];
			for (const [key, shown] of Object.entries(visible)) {
				if (shown && !(key === "idm" && !visible.api)) continue;
				hide.push(`.pl-button-mode[data-mode="${key}"]`, `.fs-other-tools > .${key}`);
				if (key === "idm") hide.push(`.${mount}.btn[type="idm"]`, `.${mount}.btn[type="sendto.idm"]`);
			}
			if (only || (!(visible.api && visible.idm) && !visible.curl && !visible.aria2 && !visible.bitcomet && !visible.abdm)) {
				hide.push(".fs-other-tools");
			}
			base.addStyle(`${mount}-flux-visibility`, "style", hide.length ? hide.join(",\n") + "{display:none!important}" : "", "head");
		},

		bindFluxSettings(panel) {
			const port = panel.querySelector("[data-fs-port]");
			const token = panel.querySelector("[data-fs-token]");
			const clear = panel.querySelector("[data-fs-clear]");
			const status = panel.querySelector("[role=status]");
			const only = panel.querySelector("[data-fs-only]");
			const choices = panel.querySelectorAll("[data-fs-toggle]");
			only.checked = base.fluxSettings().only;
			only.addEventListener("change", () => {
				base.setValue("fluxswift", { ...base.fluxSettings(), only: only.checked });
				base.applyFluxVisibility();
			});
			const update = () => {
				const settings = base.fluxSettings();
				port.value = String(settings.port);
				// 已保存的令牌不回填网页。空输入保留当前端口的令牌，换端口需重新输入。
				token.value = "";
				token.placeholder = settings.token ? "已保存，留空保持不变" : "可选，默认留空";
				clear.hidden = !settings.token;
				for (const el of choices) el.checked = settings.visible[el.dataset.fsToggle];
			};
			update();

			const saveMenus = () => {
				const settings = base.fluxSettings();
				for (const el of choices) settings.visible[el.dataset.fsToggle] = el.checked;
				base.setValue("fluxswift", settings);
				base.applyFluxVisibility();
			};
			for (const el of choices) el.addEventListener("change", saveMenus);
			for (const btn of panel.querySelectorAll("[data-fs-preset]")) {
				btn.addEventListener("click", () => {
					for (const el of choices) el.checked = btn.dataset.fsPreset === "all";
					saveMenus();
				});
			}
			panel.querySelector("[data-fs-save]").addEventListener("click", () => {
				if (!port.reportValidity()) return;
				const settings = base.fluxSettings();
				if (settings.token && settings.port !== port.valueAsNumber && !token.value.trim()) {
					status.textContent = "端口已更改，请重新输入令牌或先清除旧令牌。";
					token.focus();
					return;
				}
				settings.port = port.valueAsNumber;
				settings.token = token.value.trim() || settings.token;
				base.setValue("fluxswift", settings);
				update();
				status.textContent = "已保存";
			});
			clear.addEventListener("click", () => {
				base.setValue("fluxswift", { ...base.fluxSettings(), token: "" });
				token.value = "";
				token.placeholder = "可选，默认留空";
				clear.hidden = true;
				status.textContent = "令牌已清除";
			});
			panel.addEventListener("input", () => { status.textContent = ""; });
		},

		/**
		 * 显示设置界面
		 * @author 油小猴
		 * @author hmjz100
		 * @description 构建包含 RPC 配置、终端类型等设置项的交互界面
		 * @see {@link https://www.youxiaohou.com/zh-cn/motrix.html#使用指南 RPC 配置说明}、 {@link https://www.youxiaohou.com/zh-cn/curl.html cURL 使用教程}
		 */
		showSetting(target) {
			if (target && base.fluxSettings().only) return;
			const setting = $(`<div>
				<section class="fs-settings">
					<label class="fs-mode">
						<input type="checkbox" data-fs-only>
						<strong>仅 FluxDown 下载模式</strong>
					</label>
					<p>单选直接唤起下载，多选按需获取链接。开启后仅可通过油猴 → FluxSwift → ⚙️ 设置返回此页。</p>
					<strong>本机 FluxDown</strong>
					<p>启用 FluxDown 的「浏览器脚本接管」，关闭「免打扰下载」，即可在下载前选择保存目录。</p>
					<div class="fs-connection">
						<label>服务端口<input data-fs-port type="number" inputmode="numeric" min="1024" max="65535" required></label>
						<label>访问令牌<input data-fs-token type="password" autocomplete="new-password" spellcheck="false"></label>
						<button type="button" data-fs-save class="${mount} btn mini">保存连接</button>
					</div>
					<div class="fs-inline">
						<small>仅连接 127.0.0.1</small>
						<button type="button" data-fs-clear hidden>清除令牌</button>
						<span role="status"></span>
					</div>
					<div class="fs-inline fs-menus">
						<strong>下载菜单</strong>
						<button type="button" data-fs-preset="only">隐藏其他下载器</button>
						<button type="button" data-fs-preset="all">全部显示</button>
					</div>
					<div class="fs-choices">
						${Object.entries(base.fluxMenus).map(([key, label]) => `<label><input type="checkbox" data-fs-toggle="${key}">${label}</label>`).join("")}
					</div>
					<p>FluxDown 始终显示。菜单更改自动保存，不会清除其他下载器的配置。</p>
				</section>
				<details class="fs-other-tools">
					<summary>其他下载器配置</summary>
				<label class="${mount} setting-item tip idm" data-title="有关 IDM 服务的配置">
					<div>IDM 服务器</div>
					<button action="settings" type="idm" class="${mount} btn default" data-back-to-setting="true"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>配置</span></button>
				</label>
				<label class="${mount} setting-item tip aria2" data-title="有关 Aria2 远程服务的配置">
					<div>Aria2 服务器</div>
					<button action="settings" type="aria2" class="${mount} btn default" data-back-to-setting="true"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>配置</span></button>
				</label>
				<label class="${mount} setting-item tip bitcomet" data-title="有关比特彗星远程服务的配置">
					<div>比特彗星服务器</div>
					<button action="settings" type="bitcomet" class="${mount} btn default" data-back-to-setting="true"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>配置</span></button>
				</label>
				<label class="${mount} setting-item tip abdm" data-title="有关 AB Download Manager 远程服务的配置">
					<div>AB Download Manager 服务器</div>
					<button action="settings" type="abdm" class="${mount} btn default" data-back-to-setting="true"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>配置</span></button>
				</label>
				<label class="${mount} setting-item curl">
					<div>终端类型</div>
					<select name="terminal" class="${mount} input swal2-select listener-terminal">
					${Object.keys(temp.terminalType).map(i => `<option value="${i}" ${base.getValue("setting_curl_terminal") === i ? "selected" : ""}>${temp.terminalType[i]}</option>`).join("")}
					</select>
				</label>
				<div class="curl" style="display:flex;justify-content:flex-end;"><a href="https://www.youxiaohou.com/zh-cn/curl.html" target="_blank" class="pl-a" data-no-instant="1"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-link"></use></svg> cURL使用教程</a>，适用于 cURL 下载👆</div>
				</details>
			</div>`);
			Swal.fire({
				...temp.swalDefault,
				title: "FluxSwift 助手设置",
				width: "min(34rem, 96vw)",
				html: setting.html(),
				allowOutsideClick: false,
				showCloseButton: true,
				showConfirmButton: false,
				footer: `<p>${config.base.dom.footer}</p>`,
				didOpen: (toast) => {
					const element = $(toast);
					if (target?.data?.("back-to-downloads")) {
						element.find(".swal2-close").addClass(`${mount} tip`).attr("data-title", "返回上页").css({ "left": "10px", "right": "auto" }).text("◃");
						element.find(".fs-other-tools").prop("open", true);
						element.find(".fs-settings, .fs-other-tools > :not(.curl), .other").hide();
					} else {
						base.bindFluxSettings(toast.querySelector(".fs-settings"));
					}
				},
				willClose: () => {
					if (target?.data?.("back-to-downloads")) base.showMainDialog(config.base.dom.method[temp.mode].title, download.generateDOM(true), config.base.dom.method[temp.mode].footer);
				},
			});
		},

		/**
		 * 显示 IDM 服务设置界面
		 * @author hmjz100
		 * @description 包含 RPC 配置的交互界面
		 */
		showIDMSetting(target) {
			const IDMValue = base.getValue("setting_idm_rpc");
			const IDMSetting = `<div style="text-align:center;">适用于 IDM 推送下载</div>
				<label class="${mount} setting-item">
					<div>客户端标识</div>
					<input type="number" autocomplete="off" placeholder="用于标识 IDM 客户端扩展的标识" class="${mount} input swal2-input" data-type="idm.id" value="">
				</label>
				<p style="text-align:start">小提示：Client ID（即客户端标识）是 IDM 客户端用于标识不同浏览器 IDM 捕获扩展的唯一 ID。<br/>如果您有多个浏览器，每个浏览器都需要配置不同的客户端标识。<br/>如果填写了错误的客户端标识，将会导致 “推送到 IDM” 功能无法正常推送。</p>
				<div style="margin-top:1em;text-align:start">
					<p>Chromium 类浏览器标识请使用以下方法获取：</p>
					<ol class="list">
						<li>确保已打开扩展管理页面的 “开发人员模式”；</li>
						<li>确保已安装好 IDM 以及 IDM 浏览器扩展；</li>
						<li>右键 IDM 扩展图标，进入 “管理扩展”；</li>
						<li>在打开的浏览器的管理页面，滚动到下方；</li>
						<li>选择 “检查视图” 右侧的任意一个选项进入；</li>
						<li>在打开的 “DevTools” 窗口中，点击 “应用程序（Application）” 标签；</li>
						<li>在左侧栏中找到 “扩展存储（Extension Storage）”，展开；</li>
						<li>在展开的子项中选择 “本地（Local）”；</li>
						<li>在右侧主视图中显示的表格中找到 “client” 对应数字值；</li>
						<li>复制数字值，粘贴到上方的 “客户标识” 里；</li>
						<li>去试着获取地址，选择发送到 IDM 看看吧！</li>
					</ol>
				</div><div style="margin-top:1em;text-align:start">
					<p>Firefox 类浏览器标识请使用以下方法获取：</p>
					<ol class="list">
						<li>确保已安装好 IDM 以及 IDM 浏览器扩展；</li>
						<li>右键 IDM 扩展图标，进入 “管理扩展”；</li>
						<li>在打开的浏览器的管理页面，找到并点击 <svg class="pl-icon"><use xlink:href="#pl-icon-firefox-setting"></use></svg>（小齿轮），选择 “调试附加组件”；</li>
						<li>在打开的 “调试/运行时” 页面中，找到 “IDM Integration Module”，然后点击右侧的 “检查”；</li>
						<li>在打开的 “DevTools” 窗口中，点击 “存储（Storage）” 标签；</li>
						<li>在左侧栏中找到 “扩展存储（Extension Storage）”，展开；</li>
						<li>在展开的子项中选择 “moz-extension://” 开头的项目；</li>
						<li>在右侧主视图中显示的表格中找到 “client” 对应数字值；</li>
						<li>复制数字值，粘贴到上方的 “客户标识” 里；</li>
						<li>去试着获取地址，选择发送到 IDM 看看吧！</li>
					</ol>
				</div><div style="margin-top:1em;text-align:start">
					<p>知识拓展：配置捕获的文件扩展名</p>
					<ol class="list">
						<li>在 IDM 的 “设置” > “文件类型” > “接管下载文件扩展名” 里添加您需要捕获的文件扩展名；</li>
						<li>例如：.mp4, .avi, .mkv 等</li>
					</ol>
				</div><style>ol.list{list-style:inside decimal-leading-zero!important;margin:0;padding:0}ol.list li{list-style:inherit}ol.list:before{content:"";display:none}</style>`;
			Swal.fire({
				...temp.swalDefault,
				title: "IDM 服务设置",
				html: IDMSetting,
				icon: "success",
				iconHtml: `<img src="${config.base.icon.idm}" alt="Internet Download Manager" style="width:.8em;height:.8em;" />`,
				allowOutsideClick: false,
				showCloseButton: true,
				showConfirmButton: false,
				footer: config.base.dom.footer,
				didOpen: (toast) => {
					const element = $(toast);
					if (Object.keys(target.data()).some(key => key.startsWith("backTo"))) element.find(".swal2-close").addClass(`${mount} tip`).attr("data-title", "返回上页").css({ "left": "10px", "right": "auto" }).text("◃");
					if (IDMValue) element.find(`[data-type="idm.id"]`).val(IDMValue);
					element.find(`[data-type="idm.id"]`).on("input", (e) => {
						e.preventDefault();
						base.setValue("setting_idm_rpc", String($(e.currentTarget).val()));
					});
				},
				willClose: () => {
					if (target?.data?.("back-to-setting")) base.showSetting();
					if (target?.data?.("back-to-downloads")) base.showMainDialog(config.base.dom.method[temp.mode].title, download.generateDOM(true), config.base.dom.method[temp.mode].footer);
				},
			});
		},

		/**
		 * 显示 Aria2 服务设置界面
		 * @author hmjz100
		 * @description 包含 RPC 配置的交互界面
		 * @see {@link https://www.youxiaohou.com/zh-cn/motrix.html#使用指南 RPC 配置说明}
		 */
		showAria2Setting(target) {
			const AriaList = base.getValue("setting_aria2_rpc");
			const AriaOptions = AriaList.map((item, index) => {
				return `<option value="${index}"${item.default ? " selected" : ""}>${item.domain ? item.domain : ""}:${item.port ? item.port : ""}${item.path ? item.path : ""}</option>`;
			}).join("");
			let AriaSelected = AriaList.find(i => i.default);
			const Aria2Setting = `<div style="text-align:center;"><a href="https://www.youxiaohou.com/zh-cn/motrix.html#使用指南" target="_blank" class="pl-a" data-no-instant="1"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-link"></use></svg> RPC配置说明</a>，适用于 Aria2 推送下载</div>
				<label class="${mount} setting-item">
					<div>默认配置</div>
					<div>
						<select class="${mount} input swal2-select listener-rpc-select" data-type="aria2" style="max-width:50%;min-width:auto">
							${AriaOptions}<option value="new">+ 创建新项目</option>
						</select>
						<button class="${mount} btn danger listener-rpc-delete" data-type="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg><span>删除</span></button>
						<button class="${mount} btn listener-rpc-test" data-type="aria2" style="margin-left:0"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>测试</span></button>
					</div>
				</label>
				<label class="${mount} setting-item">
					<div>服务主机</div>
					<input type="text" autocomplete="off" placeholder="主机名，仅支持以及需带上 http(s)://，不支持 ws" class="${mount} input swal2-input listener-rpc-input" data-type="aria2.domain" value="">
				</label>
				<label class="${mount} setting-item">
					<div>服务端口</div>
					<input type="text" autocomplete="off" placeholder="端口号，例如 Motrix 为 16800，Aria2 为 6800" class="${mount} input swal2-input listener-rpc-input" data-type="aria2.port" value="">
				</label>
				<label class="${mount} setting-item">
					<div>服务路径</div>
					<input type="text" autocomplete="off" placeholder="访问路径，一般是 /jsonrpc" class="${mount} input swal2-input listener-rpc-input" data-type="aria2.path" value="">
				</label>
				<label class="${mount} setting-item">
					<div>服务密钥</div>
					<input type="text" autocomplete="off" placeholder="无密钥无需填写" class="${mount} input swal2-input listener-rpc-input" data-type="aria2.token" value="">
				</label>
				<label class="${mount} setting-item">
					<div>存储路径</div>
					<input type="text" autocomplete="off" placeholder="文件下载后保存路径，例如 D:\\Downloads\\，留空则默认" class="${mount} input swal2-input listener-rpc-input" data-type="aria2.dir" value="">
				</label>`;
			Swal.fire({
				...temp.swalDefault,
				title: "Aria2 服务设置",
				html: Aria2Setting,
				icon: "info",
				iconHtml: "⚙︎",
				allowOutsideClick: false,
				showCloseButton: true,
				showConfirmButton: false,
				footer: config.base.dom.footer,
				didOpen: (toast) => {
					const element = $(toast);
					if (Object.keys(target.data()).some(key => key.startsWith("backTo"))) element.find(".swal2-close").addClass(`${mount} tip`).attr("data-title", "返回上页").css({ "left": "10px", "right": "auto" }).text("◃");
					if (AriaSelected) {
						element.find(".listener-rpc-input").each((_, input) => {
							const type = $(input).data("type").split(".")[1];
							$(input).val(AriaSelected[type] || "");
						});
					} else {
						AriaList[0].default = true;
						base.setValue("setting_aria2_rpc", AriaList);
						AriaSelected = AriaList[0];
					}
				},
				willClose: () => {
					if (target?.data?.("back-to-setting")) base.showSetting();
					if (target?.data?.("back-to-downloads")) base.showMainDialog(config.base.dom.method[temp.mode].title, download.generateDOM(true), config.base.dom.method[temp.mode].footer);
				},
			});
		},

		/**
		 * 显示比特彗星服务设置界面
		 * @author hmjz100
		 * @description 包含 RPC 配置的交互界面
		 */
		showBitcometSetting(target) {
			const BCList = base.getValue("setting_bitcomet_rpc");
			const BCOptions = BCList.map((item, index) => {
				return `<option value="${index}"${item.default ? " selected" : ""}>${item.domain ? item.domain : ""}:${item.port ? item.port : ""}${item.path ? item.path : ""}</option>`;
			}).join("");
			let BCSelected = BCList.find(i => i.default);
			const BitcometSetting = `<div style="text-align:center;">适用于比特彗星推送下载</div>
				<label class="${mount} setting-item">
					<div>默认配置</div>
					<div>
						<select class="${mount} input swal2-select listener-rpc-select" data-type="bitcomet" style="max-width:75%;min-width:auto">
							${BCOptions}<option value="new">+ 创建新项目</option>
						</select>
						<button class="${mount} btn danger listener-rpc-delete" data-type="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg><span>删除</span></button>
					</div>
				</label>
				<label class="${mount} setting-item">
					<div>服务主机</div>
					<input type="text" autocomplete="off" placeholder="主机地址，需带上 http(s)://，但不需要写端口与路径" class="${mount} input swal2-input listener-rpc-input" data-type="bitcomet.domain" value="">
				</label>
				<label class="${mount} setting-item">
					<div>服务端口</div>
					<input type="text" autocomplete="off" placeholder="服务器端口号，一般为 8080" class="${mount} input swal2-input listener-rpc-input" data-type="bitcomet.port" value="">
				</label>
				<label class="${mount} setting-item">
					<div>服务路径</div>
					<input type="text" autocomplete="off" placeholder="一般是 /panel/task_add_httpftp_result" class="${mount} input swal2-input listener-rpc-input" data-type="bitcomet.path" value="">
				</label>
				<label class="${mount} setting-item">
					<div>服务账号</div>
					<input type="text" autocomplete="off" placeholder="本地服务器账号，无账号无需填写" class="${mount} input swal2-input listener-rpc-input" data-type="bitcomet.authName" value="">
				</label>
				<label class="${mount} setting-item">
					<div>服务密码</div>
					<input type="text" autocomplete="off" placeholder="本地服务器密码，无密码无需填写" class="${mount} input swal2-input listener-rpc-input" data-type="bitcomet.authPass" value="">
				</label>
				<label class="${mount} setting-item">
					<div>存储路径</div>
					<input type="text" autocomplete="off" placeholder="文件下载后保存路径，例如 D:\\Downloads\\，留空则默认" class="${mount} input swal2-input listener-rpc-input" data-type="bitcomet.dir" value="">
				</label>`;
			Swal.fire({
				...temp.swalDefault,
				title: "比特彗星服务设置",
				html: BitcometSetting,
				icon: "info",
				iconHtml: "⚙︎",
				allowOutsideClick: false,
				showCloseButton: true,
				showConfirmButton: false,
				footer: config.base.dom.footer,
				didOpen: (toast) => {
					const element = $(toast);
					if (Object.keys(target.data()).some(key => key.startsWith("backTo"))) element.find(".swal2-close").addClass(`${mount} tip`).attr("data-title", "返回上页").css({ "left": "10px", "right": "auto" }).text("◃");
					if (BCSelected) {
						element.find(".listener-rpc-input").each((_, input) => {
							const type = $(input).data("type").split(".")[1];
							$(input).val(BCSelected[type] || "");
						});
					} else {
						BCSelected[0].default = true;
						base.setValue("setting_bitcomet_rpc", BCSelected);
						BCSelected = BCList[0];
					}
				},
				willClose: () => {
					if (target?.data?.("back-to-setting")) base.showSetting();
					if (target?.data?.("back-to-downloads")) base.showMainDialog(config.base.dom.method[temp.mode].title, download.generateDOM(true), config.base.dom.method[temp.mode].footer);
				},
			});
		},

		/**
		 * 显示 AB Download Manager 服务设置界面
		 * @author hmjz100
		 * @description 包含 RPC 配置的交互界面
		 */
		showABDMSetting(target) {
			const ABList = base.getValue("setting_abdm_rpc");
			const ABOptions = ABList.map((item, index) => {
				return `<option value="${index}"${item.default ? " selected" : ""}>${item.domain}:${item.port}</option>`;
			}).join("");
			let ABSelected = ABList.find(i => i.default);
			const ABSetting = `<div style="text-align:center;">适用于 AB Download Manager 推送下载</div>
				<label class="${mount} setting-item">
					<div>默认配置</div>
					<div>
						<select class="${mount} input swal2-select listener-rpc-select" data-type="abdm" style="max-width:50%;min-width:auto">
							${ABOptions}<option value="new">+ 创建新项目</option>
						</select>
						<button class="${mount} btn danger listener-rpc-delete" data-type="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg><span>删除</span></button>
						<button class="${mount} btn listener-rpc-test" data-type="abdm" style="margin-left:0"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>测试</span></button>
					</div>
				</label>
				<label class="${mount} setting-item">
					<div>服务主机</div>
					<input type="text" autocomplete="off" placeholder="主机地址，需带上 http(s)://，但不需要写端口与路径" class="${mount} input swal2-input listener-rpc-input" data-type="abdm.domain" value="">
				</label>
				<label class="${mount} setting-item">
					<div>服务端口</div>
					<input type="text" autocomplete="off" placeholder="服务器端口号，一般为 15151" class="${mount} input swal2-input listener-rpc-input" data-type="abdm.port" value="">
				</label>
				<label class="${mount} setting-item">
					<div>服务密钥</div>
					<input type="text" autocomplete="off" placeholder="服务器密钥，需从客户端设置的 API Key 中获取" class="${mount} input swal2-input listener-rpc-input" data-type="abdm.key" value="">
				</label>
				<p style="text-align:start">小提示：ABDM 无头推送接口强制要求提供服务器密钥；该要求不受 “使用 API Key” 选项是否关闭的影响。</p>
				<label class="${mount} setting-item">
					<div>存储路径</div>
					<input type="text" autocomplete="off" placeholder="文件下载后保存路径，例如 D:\\Downloads\\，留空则默认" class="${mount} input swal2-input listener-rpc-input" data-type="abdm.dir" value="">
				</label>
				<p style="margin-top:1em;text-align:start">小提示：将客户端的“显示下载进度对话框”与“显示下载完成对话框”设置项关闭后可实现与 Aria2 类似的无感下载。</p>`;
			Swal.fire({
				...temp.swalDefault,
				title: "ABDM 服务设置",
				html: ABSetting,
				icon: "info",
				iconHtml: "⚙︎",
				allowOutsideClick: false,
				showCloseButton: true,
				showConfirmButton: false,
				footer: config.base.dom.footer,
				didOpen: (toast) => {
					const element = $(toast);
					if (Object.keys(target.data()).some(key => key.startsWith("backTo"))) element.find(".swal2-close").addClass(`${mount} tip`).attr("data-title", "返回上页").css({ "left": "10px", "right": "auto" }).text("◃");
					if (ABSelected) {
						element.find(".listener-rpc-input").each((_, input) => {
							const type = $(input).data("type").split(".")[1];
							$(input).val(ABSelected[type] || "");
						});
					} else {
						ABSelected[0].default = true;
						base.setValue("setting_abdm_rpc", ABSelected);
						ABSelected = ABList[0];
					}
				},
				willClose: () => {
					if (target?.data?.("back-to-setting")) base.showSetting();
					if (target?.data?.("back-to-downloads")) base.showMainDialog(config.base.dom.method[temp.mode].title, download.generateDOM(true), config.base.dom.method[temp.mode].footer);
				},
			});
		},

		/**
		 * 显示美化设置界面
		 * @author hmjz100
		 * @description 提供主题颜色选择器和各网盘界面美化配置
		 * @fires .listener-color - 主题色选择事件
		 * @fires .listener-theme - 网盘主题配置变更事件
		 */
		showBeautify() {
			function changeColor() {
				temp.color = base.getValue("setting_ui_theme").color;
				return config.base.dom.themes.map(item => {
					return `<div class="listener-color" style="--color:${item.color}" data-color="${item.color}">
						<div class="mask">
							${item.name.split("|").map(part => `<div>${part}</div>`).join("")}
							${item.color === temp.color ? `<div class="this"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"></use></svg></div>` : ""}
						</div>
					</div>`;
				}).join("")
			}
			function changeTheme() {
				const themeList = [
					{ name: "百度网盘", key: "$baidu" },
					{ name: "阿里云盘", key: "$aliyun" },
					{ name: "移动云盘", key: "$mcloud" },
					{ name: "天翼云盘", key: "$tcloud" },
					{ name: "迅雷云盘", key: "$xunlei" },
					{ name: "光鸭云盘", key: "$guangya" },
					{ name: "夸克网盘", key: "$quark" },
					{ name: "UC 网盘", key: "$uc" },
					{ name: "123 云盘", key: "$123pan" }
				];
				return themeList.map(item => {
					return `<label class="${mount} setting-item">
						<div>${item.name}</div>
						<input type="checkbox" class="${mount} input swal2-checkbox listener-theme" data-type="${item.key}" ${base.getValue("setting_ui_theme").custom[item.key] === true ? "checked" : ""}>
					</label>`;
				}).join("");
			}
			const beautify = $(`<div>
				<label class="${mount} setting-item" style="justify-content:center"><div class="pl-color">${changeColor()}</div></label>
				<div class="${mount} setting-item"><div>替换界面配色为主题颜色<br/>*将在网页刷新后生效</div><div class="right checkboxies">${changeTheme()}</div></div>
				<style>
					.pl-color{display:grid!important;grid-template-columns:repeat(5, var(--pl-color-width));gap:10px;--pl-color-width:55px}
					.pl-color > div{background-color:var(--color);width:var(--pl-color-width);height:var(--pl-color-width);box-sizing:border-box;cursor:pointer}
					.pl-color .mask{width:calc(var(--pl-color-width) - 2px);height:calc(var(--pl-color-width) - 2px);opacity:0;transition:opacity.2s;color:#FFF;font-size:13px;display:flex;align-items:center;justify-content:center;flex-direction:column}
					.pl-color > div:hover .mask{opacity:1}
					.right.checkboxies{display:grid!important;grid-template-columns:repeat(2, 98px);gap:10px}
					.${mount}.input[type=checkbox]{height:20px;width:20px;padding:0!important;background-image:none!important}
				</style>
			</div>`)
			Swal.fire({
				...temp.swalDefault,
				title: "(✿ᴗ‿ᴗ) 助手美化",
				html: beautify.html(),
				icon: "success",
				iconHtml: "🍃︎",
				allowOutsideClick: false,
				showCloseButton: true,
				showConfirmButton: false,
				footer: config.base.dom.footer,
			});
		},

		/**
		 * 显示调试信息面板
		 * @description 展示脚本运行时环境、版本信息及依赖状态
		 * @author hmjz100
		 * @property{String} manageHandler - 外部管理器名称
		 * @property{String} manageVersion - 外部管理器版本
		 */
		showDebug() {
			let debugInfo = "";
			debugInfo += `<span>以下内容均为脚本自检信息<br/>本页面仅作为调试使用<span>`;
			debugInfo += `<label class="${mount} setting-item"><div>[外] 管理器名称</div>${info.mhandler ? info.mhandler : "无法获取"}</label>`;
			debugInfo += `<label class="${mount} setting-item"><div>[外] 管理器版本</div>${info.mversion ? info.mversion : "无法获取"}</label>`;
			debugInfo += `<label class="${mount} setting-item"><div>[内] 脚本挂载点</div>${mount ? `${mount.toLowerCase()}.${mount}` : "无法获取"}</label>`;
			debugInfo += `<label class="${mount} setting-item"><div>[外] 脚本名称</div>${info.name ? info.name : "无法获取"}</label>`;
			debugInfo += `<label class="${mount} setting-item"><div>[外] 脚本作者</div>${info.author ? info.author : "无法获取"}</label>`;
			debugInfo += `<label class="${mount} setting-item"><div>[外/内] 脚本版本</div>${info.version ? info.version : "无法获取"}</label>`;
			debugInfo += `<label class="${mount} setting-item"><div>[外/内] 脚本图标</div>${info.icon ? `<img style="max-width:30%" src="${info.icon}"></img>` : "无法获取"}</label>`;
			debugInfo += `<label class="${mount} setting-item"><div>[内] 公众号二维码</div>${config.base?.service?.account ? `<img style="max-width:30%" src="${config.base.service.account}"></img>` : "无法获取"}</label>`;
			debugInfo = "<div>" + debugInfo + "</div>";
			Swal.fire({
				...temp.swalDefault,
				icon: "info",
				title: "调试信息",
				html: debugInfo,
				allowOutsideClick: false,
				showCloseButton: true,
				footer: config.base.dom.footer,
			});
		},

		/**
		 * 显示版本更新日志
		 * @author hmjz100
		 * @description 按时间倒序展示所有历史版本更新内容
		 */
		async showUpdate() {
			await Swal.fire({
				...temp.swalDefault, title: `FluxSwift ${info.version}`,
				html: "<p>新增「仅 FluxDown 下载模式」。单选直接唤起 FluxDown，多选时点击哪一项才获取哪一项的链接。</p><p>可在油猴 → FluxSwift → ⚙️ 设置中开启或关闭。</p>",
				footer: `<p>${config.base.dom.footer}</p>`, showCloseButton: true
			});
		},

		/**
		 * 创建浮动指示框
		 * @description 一个究极好用的指示框，支持监听元素悬停事件动态改变位置，亦能显示文件名与大小
		 * @author 油小猴
		 * @author hmjz100
		 * @fires .${mount}.tip - 鼠标移动事件触发指示框定位
		 * @see {@link temp.color} 使用全局主题色渲染文件大小信息
		 */
		createTip() {
			let tooltip = document.querySelector(`.${mount}.tooltip`);
			let ticking = false; // 用于 rAF 节流
			let currentTarget = null;

			// 更新位置
			const updatePosition = (x, y) => {
				if (!tooltip) return;
				let X = x + 10;
				let Y = y + 20;
				const clientWidth = document.documentElement.clientWidth;
				const clientHeight = document.documentElement.clientHeight;
				const scrollLeft = document.documentElement.scrollLeft || document.body.scrollLeft;
				const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
				if (X + tooltip.offsetWidth > clientWidth + scrollLeft) {
					X = clientWidth + scrollLeft - tooltip.offsetWidth;
				}
				if (X < scrollLeft) {
					X = scrollLeft;
				}
				if (Y + tooltip.offsetHeight > clientHeight + scrollTop) {
					Y = clientHeight + scrollTop - tooltip.offsetHeight;
				}
				if (Y < scrollTop) {
					Y = scrollTop;
				}
				// 使用 translate3d 的性能远高于 top/left，它不触发布局计算，还拥有 GPU 加速
				tooltip.style.transform = `translate3d(${X}px, ${Y}px, 0)`;
			};

			// 内容渲染
			const renderContent = (target) => {
				const { title, } = target.dataset;
				let html, dual = false;

				if (title) {
					html = `<span>${title}</span>`;
				} else {
					const nameEl = target.querySelector(".name");
					const sizeEl = target.querySelector(".size");
					const name = nameEl ? nameEl.textContent : "";
					const sizeText = sizeEl ? sizeEl.textContent : "";

					html = `<span>${base.escapeHTML(name)}</span>`;
					if (sizeText) {
						dual = true;
						html += `<span style="background-color:${temp.color}">${sizeText}</span>`;
					}
				}

				if (!tooltip) {
					tooltip = document.createElement("div");
					tooltip.className = "pl-tooltip";
					tooltip.style.position = "absolute";
					tooltip.style.willChange = "transform"; // 告知浏览器提前准备层合成
					tooltip.style.pointerEvents = "none"; // 防止指示框挡住鼠标导致抖动
					temp.mount[0].appendChild(tooltip);
				}

				if (dual) {
					tooltip.classList.add("dual");
				} else {
					tooltip.classList.remove("dual");
				}

				tooltip.innerHTML = html;
				tooltip.style.display = "flex";
			};

			// 事件处理
			const handleMove = (e) => {
				if (!currentTarget) return;

				// 获取坐标，PointerEvent 统一了 clientX/Y
				const x = e.pageX;
				const y = e.pageY;

				if (!ticking) {
					// 使用 requestAnimationFrame 节流，确保每帧只更新一次位置
					requestAnimationFrame(() => {
						updatePosition(x, y);
						ticking = false;
					});
					ticking = true;
				}
			};

			const handleOver = (e) => {
				const target = e.target.closest(`.${mount}.tip`);
				if (!target) return;

				currentTarget = target;
				renderContent(target);
				updatePosition(e.pageX, e.pageY);
			};

			const handleOut = (e) => {
				// 只有离开到非 tooltip/${mount}.tip 区域才隐藏
				const related = e.relatedTarget;
				if (!related || !related.closest(`.${mount}.tip, .${mount}.tooltip`)) {
					currentTarget = null;
					if (tooltip) tooltip.style.display = "none";
				}
			};

			// 事件监听
			document.addEventListener("pointerover", handleOver);
			document.addEventListener("pointermove", handleMove, { passive: true }); // 使用 passive: true 提升滚动性能
			document.addEventListener("pointerout", handleOut);
		},

		/**
		 * 创建加载状态弹窗
		 * @author 油小猴
		 * @description 生成包含旋转动画的加载容器
		 */
		createLoading() {
			return $(`<div class="pl-loading"><div class="pl-loading-box"><div><div></div><div></div></div></div></div>`);
		},

		/**
		 * 获取镜像列表
		 * @author 油小猴
		 * @description 根据原始地址和镜像域名列表生成多个镜像地址，支持多线程下载。
		 * 每个镜像地址会根据 thread 参数生成多个重复地址（通过添加 `&` 符号区分）。
		 * @param {String} link - 原始下载地址
		 * @param {Array<String>} mirror - 镜像域名数组
		 * @param {Number} [thread=2] - 每个镜像生成的线程数（地址重复次数），默认为 2
		 * @returns {String} 所有镜像地址组成的字符串，每行一个地址
		 *
		 * @example
		 * getMirrorList("https://example.com/file.zip", ["mirror1.com", "mirror2.com"], 2)
		 * // 返回:
		 * // https://mirror1.com/file.zip
		 * // https://mirror1.com/file.zip&
		 * // https://mirror2.com/file.zip
		 * // https://mirror2.com/file.zip&
		 */
		getMirrorList(link, mirror, thread = 2) {
			try {
				const host = new URL(link).host;
				const mirrors = [];
				for (let i = 0; i < mirror.length; i++) {
					for (let j = 0; j < thread; j++) {
						const item = link.replace(host, mirror[i]) + "&".repeat(j);
						mirrors.push(item);
					}
				}
				return mirrors.join("\n");
			} catch {
				return undefined
			}
		},

		/**
		 * 添加页面元素监听
		 * @author 油小猴
		 * @author hmjz100
		 * @description 详见代码
		 */
		addPageListener() {
			$doc.on("click", `.${mount}[action="settings"][type]`, async (e) => {
				if (base.fluxSettings().only) return;
				e.preventDefault();
				const target = $(e.currentTarget);
				const type = target.attr("type");
				if (!type) base.showSetting(target);
				switch (type) {
					case "idm": base.showIDMSetting(target); break;
					case "curl": base.showSetting(target); break;
					case "aria2": base.showAria2Setting(target); break;
					case "bitcomet": base.showBitcometSetting(target); break;
					case "abdm": base.showABDMSetting(target); break;
					default: break;
				}
			});
			$doc.on("change", ".listener-rpc-select", async (e) => {
				const target = $(e.currentTarget);
				const selectedIndex = target.val();
				const type = target.data("type");
				const list = base.getValue(`setting_${type}_rpc`);
				if (selectedIndex === "new") {
					return $(".listener-rpc-input").val("");
				} else if (list[selectedIndex]) {
					list.forEach(item => {
						if (item.default) delete item.default;
					});
					list[selectedIndex].default = true;
					base.setValue(`setting_${type}_rpc`, list);
					$(".listener-rpc-input").each((_, input) => {
						const type = $(input).data("type").split(".")[1];
						$(input).val(list[selectedIndex][type] || "");
					});
				}
			});
			$doc.on("input", ".listener-rpc-input", async (e) => {
				const target = $(e.currentTarget);
				let type = target.data("type");
				if (!type) return;
				type = type.split(".")
				const list = base.getValue(`setting_${type[0]}_rpc`);
				const value = target.val();
				let selectedIndex = $(".listener-rpc-select option:selected").val();
				if (selectedIndex === "new") {
					list.forEach((item) => {
						if (item.default) delete item.default;
					});
					list.push({
						domain: "",
						port: "",
						path: "",
						default: true
					});
					base.setValue(`setting_${type[0]}_rpc`, list);
					selectedIndex = list.length - 1
				}
				list[selectedIndex][type[1]] = value;
				base.setValue(`setting_${type[0]}_rpc`, list)
				const select = $(".listener-rpc-select");
				let options;
				if (type[0] === "idm") {
					options = list.map((item, index) => {
						return `<option value="${index}"${item.default ? " selected" : ""}>${item.id ? item.id : "0"}</option>`;
					}).join("")
				} else {
					options = list.map((item, index) => {
						return `<option value="${index}"${item.default ? " selected" : ""}>${item.domain ? item.domain : ""}:${item.port ? item.port : ""}${item.path ? item.path : ""}</option>`;
					}).join("")
				};
				select.html(`${options}<option value="new">+ 创建新项目</option>`);
			});
			$doc.on("click", ".listener-rpc-delete", async (e) => {
				e.preventDefault();
				const target = $(e.currentTarget);
				const type = target.data("type");
				let list = base.getValue(`setting_${type}_rpc`);
				const selectedIndex = parseInt($(".listener-rpc-select option:selected").val(), 10);
				if (selectedIndex === "new" || !confirm("您确定要删除此项目吗？")) return;
				list = list.filter((_, i) => i !== selectedIndex);
				if (list.length === 0) return alert("至少保留一个配置");
				const newDefaultIndex = selectedIndex === 0 ? 0 : selectedIndex - 1;
				list[newDefaultIndex].default = true;
				base.setValue(`setting_${type}_rpc`, list);
				const select = $(".listener-rpc-select");
				const options = list.map((item, index) => {
					return `<option value="${index}"${item.default ? " selected" : ""}>${item.domain ? item.domain : ""}:${item.port ? item.port : ""}${item.path ? item.path : ""}</option>`;
				}).join("");
				select.html(`${options}<option value="new">+ 创建新项目</option>`);
				$(".listener-rpc-input").each((_, input) => {
					const key = $(input).data("type").split(".")[1];
					$(input).val(list[newDefaultIndex][key] || "");
				});
			});
			$doc.on("click", ".listener-rpc-test", async (e) => {
				e.preventDefault();
				const target = $(e.currentTarget);
				const type = target.data("type");
				const selectedIndex = $(".listener-rpc-select option:selected").val();
				const list = base.getValue(`setting_${type}_rpc`);
				const text = target.find("span");
				const originalHtml = text.html();
				if (selectedIndex === "new" || target.data("testing") === "true") return;
				if (list[selectedIndex]) {
					target.data("testing", "true");
					text.html("等待");
					target.css({ "opacity": "0.9" });
					const selected = list.find(i => i.default);
					let result = "fail"
					if (type === "aria2") {
						const domain = selected.domain,
							port = selected.port,
							path = selected.path,
							token = selected.token;
						result = await base.testConnectToAria2(domain, port, path, token);
					} else if (type === "abdm") {
						const domain = selected.domain,
							port = selected.port;
						result = await base.testConnectToABDM(domain, port);
					}
					if (result === "success") {
						text.html("成功");
						target.css({ "background-color": "#52c41a" });
					} else {
						text.html("失败");
						target.css({ "background-color": "#cb1616" });
					}
					target.css({ "opacity": "" });
					await base.sleep(3000);
					target.data("testing", "false");
					text.html(originalHtml);
					target.css({ "background-color": "" });
				}
			});
			$doc.on("click", ".listener-open-setting", (e) => {
				if (base.fluxSettings().only) return;
				base.showSetting(e);
			});
			$doc.on("click", ".listener-open-idm-setting", (e) => {
				if (base.fluxSettings().only) return;
				base.showIDMSetting(e);
			});
			$doc.on("click", ".listener-open-aria2-setting", (e) => {
				if (base.fluxSettings().only) return;
				base.showAria2Setting(e);
			});
			$doc.on("click", ".listener-open-bitcomet-setting", (e) => {
				if (base.fluxSettings().only) return;
				base.showBitcometSetting(e);
			});
			$doc.on("click", ".listener-open-abdm-setting", (e) => {
				if (base.fluxSettings().only) return;
				base.showABDMSetting(e);
			});
			$doc.on("click", ".listener-open-updatelog", () => {
				base.showUpdate();
			});
			$doc.on("click", ".listener-open-beautify", () => {
				base.showBeautify();
			});
			$doc.on("click", ".listener-unregister", async (e) => {
				e.preventDefault();
				message.warning("正在“注入”设置项目...");
				const list = base.getValue("setting_init");
				delete list.code;
				delete list.license;
				base.setValue("setting_init", list);
				base.delValue("baidu_access_token");
				base.delValue("quark_social_token");
				location.reload();
			});
			$doc.on("change", ".listener-terminal", async (e) => {
				base.setValue("setting_curl_terminal", e.currentTarget.value);
			});
			$doc.on("click", ".listener-color", async (e) => {
				const target = $(e.currentTarget).closest(".listener-color").length > 0 ? $(e.currentTarget).closest(".listener-color") : $(e.currentTarget);
				const parent = target.closest(".pl-color");
				const mask = target.find(".mask");
				const color = target.data("color");
				if (color && parent.length > 0 && mask.length > 0) {
					parent.find(".this").remove();
					mask.append(`<div class="this"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"></use></svg></div>`);
					const list = base.getValue("setting_ui_theme")
					list.color = color;
					base.setValue("setting_ui_theme", list);
					base.addPanLinkerStyle();
				}
			});
			$doc.on("change", ".listener-theme", async (e) => {
				const list = base.getValue("setting_ui_theme");
				list.custom[e.currentTarget.dataset.type] = e.currentTarget.checked;
				base.setValue("setting_ui_theme", list);
			});
			$doc.on("click keydown", ".pl-button.fs-only", (e) => {
				if (e.type === "keydown" && (!e.currentTarget.matches('[role="button"]') || !["Enter", " "].includes(e.key))) return;
				e.preventDefault();
				e.stopPropagation();
				if (e.originalEvent?.isTrusted && !e.originalEvent.repeat) download.quickFlux(e.currentTarget);
			});
			$doc.on("click", ".pl-button-mode", async (e) => {
				if (base.fluxSettings().only) return;
				temp.mode = e.currentTarget.dataset.mode;
				if (!temp.mode) return;
				if (!base.isType(temp.main?.getLink).includes("function")) return;
				Swal.fire({
					...temp.swalDefault,
					showConfirmButton: false,
					allowOutsideClick: false,
					allowEscapeKey: false,
					allowEnterKey: false,
					title: "获取中",
					html: `...`,
					footer: "如果选的文件较多，请耐心等待获取完成哦！",
					customClass: {
						popup: "loading-popup",
						header: "loading-header",
						title: "loading-title",
						content: "loading-content",
						input: "loading-input",
						footer: "loading-footer"
					},
					willOpen: async () => {
						Swal.showLoading();
						await temp.main.getLink().catch(e => {
							// 错误信息和堆栈
							const msg = (e instanceof Error) ? e.message : String(e || "未知错误");
							let displayMsg = base.escapeHTML(msg).replaceAll("&lt;br/&gt;", "<br/>");
							// 如果已经包含格式化字符，则直接使用，否则补全格式
							if (!msg.includes("：<br/>")) {
								displayMsg = `非常规错误：<br/>${displayMsg}`;
								displayMsg += `<br/>请刷新后重试。`
							};
							message.error(displayMsg);
							return;
						});
					},
				});
			});
		},

		/**
		 * 创建基础样式
		 * @author 油小猴
		 * @author hmjz100
		 * @description 为组件添加默认的公共样式，包括浅色和深色模式适配样式。
		 */
		addPanLinkerStyle() {
			temp.color = base.getValue("setting_ui_theme").color;
			// 主题色变更时，重置 colored 标志，以便 adaptiveThemeOverride 中的 link/style 观察者
			// 能以新的 colorMap 重建，避免持有旧 colorMap 闭包与 temp.color 不一致导致的反馈循环与内存泄漏
			temp.colored = false;
			if ("beautifyPage" in temp.main) temp.main.beautifyPage();
			base.addStyle("swal-pub-style", "style", `@media (prefers-color-scheme:light){${GM_getResourceText("SwalLigt")}}`);
			base.addStyle("swal-pub-dark-style", "style", `@media (prefers-color-scheme:dark){${GM_getResourceText("SwalDark").replace(/#19191a/, "#222226")}}`);
			base.addStyle("swal-pub-custom-style", "style", `
.swal2-container > *{vertical-align:baseline;line-height:normal}
.swal2-styled{transition:all.2s}
.swal2-loader{display:none;align-items:center;justify-content:center;width:2.2em;height:2.2em;margin:0 1.875em;-webkit-animation:swal2-rotate-loading 1.5s linear 0s infinite normal;animation:swal2-rotate-loading 1.5s linear 0s infinite normal;border-width:.25em;border-style:solid;border-radius:100%;border-color:${temp.color} transparent }
.swal2-timer-progress-bar-container{position:absolute;right:0;bottom:0;left:0;grid-column:auto;overflow:hidden;border-bottom-right-radius:5px;border-bottom-left-radius:5px}
.swal2-timer-progress-bar{width:100%;height:.25em;border:1px #ffffff33 solid;border-radius:50px;background:var(--pl-c) }
.swal2-progress-steps .swal2-progress-step{z-index:20;flex-shrink:0;width:2em;height:2em;border-radius:2em;background:var(--pl-c);color:#FFF;line-height:2em;text-align:center}
.swal2-progress-steps .swal2-progress-step.swal2-active-progress-step{background:var(--pl-c) }
.swal2-progress-steps .swal2-progress-step-line{z-index:10;flex-shrink:0;width:2.5em;height:.4em;margin:0 -1px;background:var(--pl-c)}
.swal2-html-container{padding:1em 1.6em 0.3em;margin:0}
.swal2-close,div:where(.swal2-container) button:where(.swal2-close){font-family:inherit;line-height:0;position:absolute;top:10px;right:10px;border-radius:50em;transition:all.2s}
.swal2-close:hover,div:where(.swal2-container) button:where(.swal2-close):hover{color:#fff;background-color:${temp.color};font-size:60px;}
.swal2-popup.swal2-toast .swal2-close,div:where(.swal2-container) .swal2-toast button:where(.swal2-close){background-color:transparent;font-size:2em}

.swal2-popup,div:where(.swal2-container) div:where(.swal2-popup){overflow:hidden}
@media (prefers-color-scheme:light){
	.swal2-popup,div:where(.swal2-container) div:where(.swal2-popup){color:#1D1D1F;background:#F5F5F7}
	.swal2-footer,div:where(.swal2-container) .swal2-footer{color:#0000008F}
}
@media (prefers-color-scheme:dark){
	.swal2-popup,div:where(.swal2-container) div:where(.swal2-popup){color:#F5F5F7;background:#1D1D1F}
	.swal2-footer,div:where(.swal2-container) .swal2-footer{color:#FFFFFFEB}
}

div:where(.swal2-container) img:where(.swal2-banner) {max-width:100%;width:100%;margin:0!important;cursor:initial}

div:where(.swal2-container) button,
div:where(.swal2-container) input,
div:where(.swal2-container) keygen,
div:where(.swal2-container) optgroup,
div:where(.swal2-container) select,
div:where(.swal2-container) textarea {
	font-family: inherit;
	line-height: normal;
}

.swal2-styled{display:flex;justify-content:center;align-items:center;gap:5px}
.swal2-styled[style*="inline-block"]{display:inline-flex!important}
.swal2-styled.swal2-confirm,div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-confirm){background-color:${temp.color};color:#FFF}
.swal2-styled.swal2-confirm:focus,div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-confirm):focus{box-shadow:0 0 0 3px ${temp.color}80}
.swal2-styled.swal2-deny:focus,.swal2-close:focus,div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-deny):focus{box-shadow:0 0 0 3px #dc374180}
.swal2-styled.swal2-cancel:focus,div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-cancel):focus{box-shadow:0 0 0 3px #6e788180}

.swal2-styled.swal2-confirm,
.swal2-styled.swal2-deny,
.swal2-styled.swal2-cancel,
div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-confirm),
div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-deny),
div:where(.swal2-container) button:where(.swal2-styled):where(.swal2-cancel)
{border-radius:50px}

div:where(.swal2-container) div:where(.swal2-actions):not(.swal2-loading) .swal2-styled:hover{opacity:0.7}
.swal2-backdrop-show,.swal2-noanimation,div:where(.swal2-container).swal2-backdrop-show, div:where(.swal2-container).swal2-noanimation{background:rgba(25,25,26,.75);transition:backdrop-filter.2s;backdrop-filter:blur(1px)}
body.swal2-toast-shown .swal2-container{backdrop-filter:none;width:auto;max-width:100%;word-break:break-all}
.swal2-popup.swal2-toast,div:where(.swal2-container) div:where(.swal2-toast){width:auto!important;grid-template-columns:1fr auto 1fr}
.swal2-popup,div:where(.swal2-container) div:where(.swal2-popup){padding-bottom:1em;border-radius:10px}
.swal2-title,div:where(.swal2-container) h2:where(.swal2-title){height:auto}
.swal2-html-container,div:where(.swal2-container) div:where(.swal2-html-container){padding:1.3em 1.3em 0.3em;margin:0}
.swal2-footer,div:where(.swal2-container) div:where(.swal2-footer){flex-direction:column;justify-content:center;align-items:center}
.swal2-footer p,div:where(.swal2-container) div:where(.swal2-footer) p{margin:0;padding:0}
.swal2-icon-content,div:where(.swal2-icon) .swal2-icon-content{font-family:unset;line-height:normal}
div:where(.swal2-icon) .swal2-icon-content {position:relative;top:-0.025em;font-variant-emoji:text!important}

.swal2-input, .swal2-file, swal2-select, .swal2-textarea,
div:where(.swal2-container) input:where(.swal2-input),
div:where(.swal2-container) input:where(.swal2-file),
div:where(.swal2-container) input:where(.swal2-select),
div:where(.swal2-container) textarea:where(.swal2-textarea)
{box-shadow:none}

.swal2-input:focus, .swal2-file:focus, .swal2-select:focus, .swal2-textarea:focus,
.swal2-input:focus-visible, .swal2-file:focus-visible, .swal2-select:focus-visible, .swal2-textarea:focus-visible,
div:where(.swal2-container) input:where(.swal2-input):focus,
div:where(.swal2-container) input:where(.swal2-input):focus-visible,
div:where(.swal2-container) input:where(.swal2-file):focus,
div:where(.swal2-container) input:where(.swal2-file):focus-visible,
div:where(.swal2-container) input:where(.swal2-select):focus,
div:where(.swal2-container) input:where(.swal2-select):focus-visible,
div:where(.swal2-container) textarea:where(.swal2-textarea):focus,
div:where(.swal2-container) textarea:where(.swal2-textarea):focus-visible
{outline:0;border:1px solid ${temp.color};box-shadow:0 0 0 3px ${temp.color}80}

.swal2-checkbox, .swal2-file, .swal2-input, .swal2-radio, .swal2-select, .swal2-textarea,
div:where(.swal2-container) input:where(.swal2-input), div:where(.swal2-container) input:where(.swal2-file), div:where(.swal2-container) textarea:where(.swal2-textarea), div:where(.swal2-container) select:where(.swal2-select), div:where(.swal2-container) div:where(.swal2-radio), div:where(.swal2-container) label:where(.swal2-checkbox)
{margin:1em 2em}

div:where(.swal2-container){font:500 24px/normal -apple-system,"PingFang SC",Helvetica Neue,Helvetica,STHeiTi,'Source Han Sans SC','Noto Sans CJK SC','HanHei SC','方正兰亭黑_GB18030','方正兰亭黑_GBK',ui-sans-serif,sans-serif,system-ui,'Apple Color Emoji','Segoe UI Emoji','Segoe UI Symbol','Noto Color Emoji',emoji}

div:where(.swal2-container) button > span {position:relative;top:-0.025em}
html:has(.swal2-container), html.swal2-shown, body:has(.swal2-container), body.swal2-shown {font-size: unset!important}`);
			base.addStyle(`${mount}-main-style`, "style", `
:root {
	--pl-c: ${temp.color};
	--pl-c: ${temp.color};
	--pl-c-0d: ${temp.color}0d;
	--pl-c-15: ${temp.color}15;
	--pl-c-1f: ${temp.color}1f;
	--pl-c-30: ${temp.color}30;
	--pl-c-33: ${temp.color}33;
	--pl-c-80: ${temp.color}80;
	--pl-c-90: ${temp.color}90;
	--pl-c-b0: ${temp.color}b0;
	--pl-c-d0: ${temp.color}d0;
}

body.swal2-shown:not(.swal2-no-backdrop, .swal2-toast-shown) ::-webkit-scrollbar {
	width: .6em;
	height: .6em
}

body.swal2-shown:not(.swal2-no-backdrop, .swal2-toast-shown) ::-webkit-scrollbar-track {
	background: #FFF !important;
	border-radius: 10px
}

body.swal2-shown:not(.swal2-no-backdrop, .swal2-toast-shown) ::-webkit-scrollbar-thumb {
	background-color: var(--pl-c-90) !important;
	border-radius: 10px !important;
	transition: background-color .2s;
	will-change: background-color
}

body.swal2-shown:not(.swal2-no-backdrop, .swal2-toast-shown) ::-webkit-scrollbar-thumb:hover {
	background-color: var(--pl-c-d0) !important
}

@media (prefers-color-scheme:dark) {
	body.swal2-shown:not(.swal2-no-backdrop, .swal2-toast-shown) ::-webkit-scrollbar-track {
		background: #606266 !important
	}
}

.pl-popup {
	min-width: 70%;
	max-width: 95%;
	font-size: 12px
}

.pl-header {
	display: flex;
	align-items: flex-start;
	margin: 0 0 10px;
	padding: 0 0 5px;
	border-bottom: 1px solid #eee
}

.pl-title {
	font-size: 18px;
	white-space: nowrap;
	text-overflow: ellipsis
}

.pl-content {
	padding: 0;
	font-size: 12px
}

.pl-footer {
	display: block;
	text-align: center;
	font-size: 15px
}

.pl-icon {
	display: inline;
	align-self: center;
	align-items: center;

	width: 15px;
	height: 15px;
	font-size: 18px;
	vertical-align: 0;
	flex-shrink: 0;

	fill: currentColor;
	overflow: hidden
}

.pl-a .pl-icon {
	display: inline-flex;
	vertical-align: baseline;
}

.pl-a {
	display: inline;
	position: relative;
	overflow: hidden;
	vertical-align: baseline;
	border-bottom: 2px solid var(--pl-c);
	color: var(--pl-c);
	text-decoration: none !important;
	transition: color .3s, opacity .3s;
	will-change: color, opacity
}

.pl-a::before {
	content: "";
	position: absolute;
	z-index: -1;
	left: 0;
	bottom: 0;
	width: 100%;
	height: 100%;
	background-color: var(--pl-c);
	transform: scaleY(0);
	transform-origin: bottom center;
	transition: transform .15s, opacity .3s;
	will-change: transform
}

.pl-a:hover,
.pl-a:focus {
	color: #FFF
}

.pl-a:hover::before,
.pl-a:focus::before {
	transform: scaleY(1)
}

.pl-a:active {
	opacity: 0.8;
	color: #FFF
}

/* 独立组件 - 下载列表 */
.${mount}.main {
	display: flex;
	flex-direction: column;
	gap: 8px;
	min-height: 50px;
	max-height: calc(100vh - 300px);
	padding: 8px 6px;
	overflow: auto;
	background: var(--pl-c-15);
	border-radius: 10px
}
.${mount}.main > .item {
	width: max-content;
	min-width: 100%;
	flex-shrink: 0;
	box-sizing: border-box;
	display: flex;
	align-items: center;
	gap: 10px;
	padding: 5px;
	background: var(--pl-c-30);
	border-radius: 8px
}
.${mount}.main > .item > .name {
	flex: 0 0 150px;
	min-width: 100px;
	overflow: hidden;
	text-align: left;
	white-space: nowrap;
	text-overflow: ellipsis;
	cursor: default
}
.${mount}.main > .item > .name > * {
	overflow: hidden;
	text-align: left;
	white-space: nowrap;
	text-overflow: ellipsis
}
.${mount}.main > .item > .link {
	flex: 1;
	cursor: pointer
}
.${mount}.main > .item > a.link {
	overflow: hidden;
	text-align: left;
	white-space: nowrap;
	text-overflow: ellipsis;
	color: var(--pl-c);
	transition: color .15s;
	will-change: color
}
.${mount}.main > .item > a.link:hover {
	color: #FFF
}
.${mount}.main > .item > .message {
	display: flex;
	flex: 1;
	justify-content: space-between
}
.${mount}.main > .item > .downing {
	display: flex;
	flex: 1;
	min-width: 200px;
	align-items: center;
	gap: 10px
}
.${mount}.extra {
	display: flex;
	align-items: center;
	gap: 10px;
	overflow: auto;
	background-color: var(--pl-c-15);
	border-radius: 10px
}
.${mount}.extra:has(>*) {
	margin-top: 1.25em;
	padding: 8px 6px
}
.${mount}.extra>.${mount}.btn[action="all"]:not([type*="idm"],[type*="bitcomet"]),
.${mount}.extra>.${mount}.btn[action="copy"][type*="curl"],
.${mount}.extra>.${mount}.btn[action="copy"][type*="bitcomet"] {
	flex: 1
}
.${mount}.extra:not(:has(>.${mount}.btn[action="all"], >.${mount}.btn[action="copy"][type*="curl"], >.${mount}.btn[action="copy"][type*="bitcomet"]))>* {
	flex: 1
}

/* 独立组件 - 进度条 */
.${mount}.progress-bar {
	display: flex;
	flex: 1;
	min-width: 120px;
	position: relative;
	height: 33px;
	overflow: hidden;
	border-radius: 50px;
	background-color: #ebebeb;
	color: #333
}
@media (prefers-color-scheme:dark) {
	.${mount}.progress-bar {
		background-color: #808080;
		color: #FFF
	}
}
.${mount}.progress-bar > .foreground,
.${mount}.progress-bar > .background {
	display: flex;
	position: absolute;
	top: 0;
	left: 0;
	align-items: center;
	justify-content: space-around;
	height: 100%;
	width: var(--width, 0);
	transition: width .4s linear;
	will-change: width
}
.${mount}.progress-bar > .foreground {
	z-index: 2;
	overflow: hidden;
	border-radius: 50px;
	background-color: var(--pl-c);
	background-image: linear-gradient(45deg,hsla(0,0%,100%,.15) 25%,transparent 0,transparent 50%,hsla(0,0%,100%,.15) 0,hsla(0,0%,100%,.15) 75%,transparent 0,transparent);
	background-size: 3vh 3vh;
	-webkit-animation: 1s linear reverse infinite progress-bar-stripes;
	animation: 1s linear reverse infinite progress-bar-stripes;
	color: #FFF
}
.${mount}.progress-bar > .background {
	z-index: 1;
	overflow: visible;
	background-color: transparent
}
@-webkit-keyframes progress-bar-stripes {
	from { background-position: 3vh 0 }
	to { background-position: 0 0 }
}
@keyframes progress-bar-stripes {
	from { background-position: 3vh 0 }
	to { background-position: 0 0 }
}
.${mount}.progress-bar > .foreground > .text,
.${mount}.progress-bar > .background > .text {
	padding: 0 13px;
	font-size: 12px;
	font-weight: 500;
	line-height: 1;
	white-space: nowrap
}

/* FluxSwift */
.pl-button-mode[data-mode="fluxdown"] { color: var(--pl-c) !important; font-weight: 650 !important }
.pl-dropdown-menu:has([data-mode="fluxdown"]) { min-width: 142px }
.${mount}.main > .item.fs-file { width: 100%; flex-wrap: wrap }
.${mount}.main > .item.fs-file > .name { flex: 2 1 180px }
.${mount}.main > .item.fs-file > .btn { flex: 1 1 180px }
.${mount}.btn.flux:not(.success):not(.danger) { background: #1962cc }
.${mount}.btn.flux:disabled { cursor: default }
.${mount}.btn.flux.success { background: #15734b }

/* 独立组件 - 按钮 */
.${mount}.btn {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 5px;
	padding: 0.3125em 0.55em;
	border: 0;
	border-radius: 50px;
	outline: none;
	background: var(--pl-c);
	color: #FFF !important;
	font-size: 1.125em;
	white-space: nowrap;
	word-break: keep-all;
	cursor: pointer;
	transition: opacity .2s, box-shadow .2s;
	will-change: opacity, box-shadow
}
.${mount}.btn.mini { font-size: 12px; padding: 0.625em 1.1em }
.${mount}.btn:hover { opacity: 0.8 }
.${mount}.btn:focus { box-shadow: 0 0 0 3px var(--pl-c-80) }
.${mount}.btn.success { background: #55af28 }
.${mount}.btn.success:focus { box-shadow: 0 0 0 3px #55af2880 }
.${mount}.btn.info { background: #606266 }
.${mount}.btn.info:focus { box-shadow: 0 0 0 3px #60626680 }
.${mount}.btn.warning { background: #da9328 }
.${mount}.btn.warning:focus { box-shadow: 0 0 0 3px #da932880 }
.${mount}.btn.danger { background: #cc3235 }
.${mount}.btn.danger:focus { box-shadow: 0 0 0 3px #cc323580 }
.${mount}.btn.opacity {
	animation: easeOpacity 1.2s 2;
	animation-fill-mode: forwards;
	will-change: opacity
}
@keyframes easeOpacity {
	from { opacity: 1 }
	50% { opacity: 0.35 }
	to { opacity: 1 }
}

/* 独立组件 - 设置项目 */
/* FluxSwift 设置 */
.fs-settings, .fs-other-tools {text-align:left;font-size:14px;line-height:1.5;color:inherit}
.fs-settings strong, .fs-other-tools summary {font-size:15px;font-weight:600}
.fs-settings p {margin:5px 0 12px;opacity:.8;font-size:13px;line-height:1.55}
.fs-settings .fs-connection {display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap}
.fs-connection label {flex:1 1 155px;min-width:0;font-size:13px}
.fs-connection label:first-child {flex:0 1 103px}
.fs-connection input {display:block;box-sizing:border-box;width:100%;height:34px;margin-top:4px;padding:5px 8px;border:1px solid #8887;border-radius:7px;background:transparent;color:inherit;font-size:14px}
.fs-settings .fs-inline {display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:7px;font-size:12px}
.fs-inline small {font-size:inherit;opacity:.75}
.fs-inline [role=status] {margin-left:auto}
.fs-settings .fs-inline button {font-size:13px;cursor:pointer;padding:3px;color:inherit;background:transparent;border:0;text-decoration:underline;text-underline-offset:3px}
.fs-settings .fs-inline button:hover {opacity:.75}
.fs-settings .fs-menus {margin:16px 0 8px;padding-top:14px;border-top:1px solid #8884}
.fs-menus strong {margin-right:auto}
.fs-choices {display:grid;grid-template-columns:repeat(auto-fit,minmax(126px,1fr));gap:6px}
.fs-choices label {display:flex;align-items:center;gap:7px;cursor:pointer;background:var(--pl-c-15);padding:8px 10px;border-radius:7px}
.fs-settings .fs-mode {display:flex;align-items:center;gap:9px;cursor:pointer}
.fs-settings .fs-mode + p {margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid #8884}
.pl-button.fs-only, .pl-button.fs-only button, .pl-button.fs-only .text {white-space:nowrap;min-width:max-content;cursor:pointer}
.pl-button.fs-only .anticon-caret-down {display:none}
.pl-button.fs-only[aria-busy], .pl-button.fs-only[aria-busy] button {cursor:progress;opacity:.8}
.fs-mode input[type=checkbox], .fs-choices input[type=checkbox] {appearance:auto;width:16px;height:16px;margin:0;accent-color:var(--pl-c);cursor:pointer}
.fs-other-tools summary {cursor:pointer;border-top:1px solid #8884;padding-top:12px}
.fs-other-tools .curl {font-size:13px}

.${mount}.setting-item {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 12px;
	margin-top: 1em
}
/* 左侧标题 */
.${mount}.setting-item > *:nth-child(1) {
	flex-shrink: 0;
	white-space: nowrap;
}
/* 右侧内容 */
.${mount}.setting-item>*:nth-child(2) {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	max-width: 80%;
	box-sizing: border-box;
}
.${mount}.setting-item>.left:nth-child(2) {
	justify-content: flex-start;
}
.${mount}.setting-item>.right:nth-child(2) {
	justify-content: flex-end;
}
/* 当第二位是容器或输入框/选择框 */
.${mount}.setting-item > div:nth-child(2),
.${mount}.setting-item > input:nth-child(2):not([type="checkbox"]),
.${mount}.setting-item > select:nth-child(2) {
	flex: 1;
	width: 100%;
	min-width: 0;
}
/* 当第二位是单个按钮、链接等操作元素 */
.${mount}.setting-item > button:nth-child(2),
.${mount}.setting-item > a:nth-child(2),
.${mount}.setting-item > .btn:nth-child(2) {
	flex: 0 0 auto; /* 不放大、不缩小，保持原大小 */
	width: fit-content; /* 适应自身宽度 */
	white-space: nowrap; /* 防止文字折行 */
}
/* 当第二位是容器组合：内部有输入框/选择框 */
.${mount}.setting-item > div:nth-child(2) > select,
.${mount}.setting-item > div:nth-child(2) > input:not([type="checkbox"]) {
	flex: 1;
	min-width: 0; /* 允许缩小，触发 ellipsis 省略号 */
}
/* 当第二位是容器组合，内部有按钮 */
.${mount}.setting-item > div:nth-child(2) > button,
.${mount}.setting-item > div:nth-child(2) > a,
.${mount}.setting-item > div:nth-child(2) > .btn {
	flex: 0 0 auto; /* 不放大、不缩小，保持原大小 */
	white-space: nowrap; /* 防止文字折行 */
}
/* 嵌套子设置项防样式污染 */
.${mount}.setting-item .${mount}.setting-item {
	margin: 0;
	gap: 5px
}

/* ----------====================---------- */
.pl-button,
.pl-dropdown-menu {
	transition: all .2s
}

.pl-button {
	position: relative
}

.pl-button .pl-dropdown-menu {
	opacity: 0;
	transform: scaleY(0);
	transform-origin: top;
	pointer-events: none;
	transition: opacity 0.2s cubic-bezier(0.755, 0.05, 0.855, 0.06), transform 0.2s cubic-bezier(0.755, 0.05, 0.855, 0.06); /* Ant Design */
	will-change: transform, opacity;
}
.pl-button .pl-dropdown-menu.reverse {
	opacity: 0;
	transform: scaleY(0);
	transform-origin: bottom;
	pointer-events: none;
	transition: opacity 0.2s cubic-bezier(0.755, 0.05, 0.855, 0.06), transform 0.2s cubic-bezier(0.755, 0.05, 0.855, 0.06); /* Ant Design */
	will-change: transform, opacity;
}
.pl-button:hover .pl-dropdown-menu {
	opacity: 1;
	transform: scaleY(1);
	pointer-events: auto;
	transition: opacity 0.2s cubic-bezier(0.23, 1, 0.32, 1), transform 0.2s cubic-bezier(0.23, 1, 0.32, 1); /* Ant Design */
}

.pl-button-init {
	opacity: 0.5;
	animation: easeInitOpacity 1.2s 5;
	animation-fill-mode: forwards
}
@keyframes easeInitOpacity {
	from { opacity: 0.5 }
	50% { opacity: 1 }
	to { opacity: 0.5 }
}

.pl-dropdown-menu {
	position: absolute;
	z-index: 999;
	min-width: 138px;
	padding: 5px 0;
	border: none;
	border-radius: 5px;
	color: #1D1D1F;
	background: #F5F5F7;
	box-shadow: 0 6px 16px 0 rgba(0,0,0,0.08), 0 3px 6px -4px var(--pl-c-1f, rgba(0, 0, 0, 0.12)), 0 9px 28px 8px var(--pl-c-0d, rgba(0, 0, 0, 0.05)); /* Ant Design */
	-webkit-box-shadow: 0 6px 16px 0 rgba(0,0,0,0.08), 0 3px 6px -4px var(--pl-c-1f, rgba(0, 0, 0, 0.12)), 0 9px 28px 8px var(--pl-c-0d, rgba(0, 0, 0, 0.05)); /* Ant Design */
	text-align: center
}

@media (prefers-color-scheme:dark) {
	.pl-dropdown-menu {
		color: #F5F5F7;
		background: #282829
	}
}

.pl-button-mode {
	display: flex!important;
	align-items: center;
	justify-content: flex-start;
	gap: 5px;
	height: 30px;
	padding: 0 10px !important;
	background-color: transparent;
	color: inherit !important;
	white-space: nowrap;
	cursor: pointer;
	font: 500 12px/normal -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,'Noto Sans SC','Noto Sans',ui-sans-serif,sans-serif,system-ui,'Apple Color Emoji','Segoe UI Emoji','Segoe UI Symbol','Noto Color Emoji',emoji !important;
	transition: background-color .2s;
	will-change: background-color
}

@media (prefers-color-scheme:dark) {
	.pl-dropdown-menu .pl-button-mode {
		color: #F5F5F7 !important
	}
}

.pl-button-mode:hover {
	color: var(--pl-c) !important;
	background-color: var(--pl-c-33) !important
}

@media (prefers-color-scheme:dark) {
	.pl-button-mode:hover {
		color: #F5F5F7 !important;
		background-color: var(--pl-c) !important
	}
}

header[style="display:none;"]~.pl-button {
	display: inline-block;
	position: fixed;
	z-index: 99999;
	top: 0.6em;
	left: 65%
}

.color-button {
	display: inline-flex;
	border: 1px solid var(--pl-c) !important;
	border-color: var(--pl-c) !important;
	background: var(--pl-c) !important;
	transition: background .2s, border-color .2s;
	will-change: background, border-color
}

.color-button:hover {
	border-color: var(--pl-c) !important;
	background: var(--pl-c-b0) !important
}

.ali-button {
	display: flex;
	position: relative;
	align-items: center;
	justify-content: center;
	height: 32px;
	margin-left: 20px;
	padding: 8px 16px;
	border: 0 solid transparent;
	border-radius: 100px;
	background: var(--pl-c);
	color: var(--basic_white);
	font-size: 14px;
	cursor: pointer;
	transition: background .2s;
	will-change: background
}

.ali-button:hover {
	background: var(--pl-c-d0)
}

.ali-btn-icon {
	vertical-align: -0.2em
}

.mcloud-button {
	float: left;
	position: relative;
	margin: 20px 24px 20px 0;
	width: 110px;
	height: 36px;
	background: var(--pl-c);
	border-radius: 2px;
	color: #FFF;
	font-size: 14px;
	line-height: 39px;
	text-align: center;
	cursor: pointer;
	will-change: background
}

.mcloud-button:hover {
	background: var(--pl-c-b0)
}

.mcloud-share-button {
	display: inline-block;
	position: relative;
	height: 36px;
	padding: 0 24px;
	border: 1px solid var(--pl-c);
	border-radius: 2px;
	background: var(--pl-c);
	color: #FFF;
	font-size: 14px;
	line-height: 36px;
	text-align: center;
	will-change: background
}

.mcloud-share-button:hover {
	background: var(--pl-c-b0)
}

.mcloud-btn {
	display: inline-block;
	height: 20px;
	background: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAMAAAC7IEhfAAAAAXNSR0IB2cksfwAAAAlwSFlzAAALEwAACxMBAJqcGAAAAGNQTFRFAAAA////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////mkUNoAAAACF0Uk5TAAbHPP9AMRtr9PwrV8zqXfmNgDODHTLD4iJxhGJJ8Z269m0aDgAAAMZJREFUeJzd0ssOgyAQBVDUK74rWq0PFP3/ryxqTMdGqJtuvGHD5CTDTGDs3nFc17kEPcC7BH3At/Tjvk5AYbBU+NcrwghL4uQDk3gtRSF1KWCCQEpghkd+3jp/ICNQoDANU0AQCJQmWAJ3h8+q3mFdvSywQdttsGvRWGAPLReoHXrbG6WWAzBoJ+3DaCnWI39NLbcvszvLeuTB2fYoqbNBNo7sGjzk31BhMsEJitxmiKk8zSQwE8gFjBGcNuCzOmdqPrib5A2JRQ7qK9g+hQAAAABJRU5ErkJggg==") no-repeat;
	background-size: 20px 20px;
	text-indent: 25px;
	line-height: 20px
}

.tcloud-button {
	position: relative;
	height: 30px;
	margin-right: 12px;
	padding: 0 12px;
	border: 1px solid var(--pl-c);
	background: var(--pl-c);
	color: #FFF;
	font-size: 12px;
	line-height: 28px;
	cursor: pointer;
	will-change: background, border-color
}

.tcloud-button:hover {
	border-color: var(--pl-c-b0);
	background: var(--pl-c-b0)
}

.xunlei-button {
	display: inline-flex;
	position: relative;
	align-items: center;
	justify-content: center;
	width: fit-content;
	height: 36px;
	margin-left: 12px;
	padding: 0px 12px;
	border: 0 solid transparent;
	border-radius: 5px;
	background: var(--pl-c);
	box-shadow: 0 0 0 0 transparent;
	color: #FFF;
	font-size: 14px;
	line-height: 1.5;
	white-space: nowrap;
	outline: 0;
	cursor: pointer;
	touch-action: manipulation;
	transition: background .2s, color .2s, border .2s, box-shadow .2s;
	will-change: background
}

.xunlei-button:hover {
	background: var(--pl-c-b0)
}

.guangya-button {
	color: #fff;
	background-color: var(--pl-c);
}

.guangya-button:hover {
	color: #fff !important;
	background-color: var(--pl-c-b0) !important
}

.quark-button,
.uc-button {
	padding: 0 14px;
	background: var(--pl-c) !important;
	background-color: var(--pl-c) !important;
	will-change: background, background-color
}

.uc-btn-icon {
	width: 20px;
	height: 20px;
	vertical-align: -0.3em
}

.uc-button {
	padding: 10px 20px !important
}

.${mount}.input {
	margin: 0;
	padding: 8px 10px !important;
	border: 1px solid #c2c2c2;
	border-radius: 5px;
	appearance: auto !important;
	font-size: 14px !important
}

.center-input {
	text-align: center;
	font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Ubuntu, "Helvetica Neue", sans-serif;
	font-weight: 300
}

.pl-tooltip {
	display: none;
	position: absolute;
	z-index: 110000;
	align-items: center;
	max-width: 600px;
	border-radius: 5px;
	background: #333;
	color: #FFF;
	font-size: 12px;
	line-height: 1.3;
	word-break: break-all;
	will-change: display, top, left
}

.pl-tooltip>* {
	padding: 5px 10px
}

.pl-tooltip.dual>*:first-child {
	border: 1px solid;
	border-color: #333 transparent #333 #333;
	border-radius: 5px 0 0 5px
}

.pl-tooltip.dual>*:last-child {
	border: 1px solid;
	border-color: #333 #333 #333 transparent;
	border-radius: 0 5px 5px 0
}

.pl-loading-box>div>div {
	position: absolute;
	border-radius: 50%
}

.pl-loading-box>div>div:nth-child(1) {
	top: 9px;
	left: 9px;
	width: 82px;
	height: 82px;
	background: #FFF
}

@keyframes load {
	0% {
		transform: rotate(0deg)
	}

	100% {
		transform: rotate(360deg)
	}
}

.pl-loading-box>div>div:nth-child(2) {
	top: 14px;
	left: 38px;
	width: 25px;
	height: 25px;
	background: var(--pl-c);
	transform-origin: 12px 36px;
	animation: load 1s linear infinite
}

.pl-loading {
	display: inline-block;
	width: 16px;
	height: 16px;
	overflow: hidden;
	background: none
}

.pl-loading-box {
	position: relative;
	width: 100%;
	height: 100%;
	transform: translateZ(0) scale(0.16);
	transform-origin: 0 0;
	backface-visibility: hidden
}

.pl-loading-box div {
	box-sizing: content-box
}

.pl-button-save {
	background-color: var(--pl-c) !important;
	color: #FFF !important
}

.pl-button-save:hover {
	background-color: var(--pl-c-d0) !important;
	color: #FFF !important
}

.swal2-container {
	z-index: 100000
}

body.swal2-height-auto {
	height: inherit
}

[class^="swal2-"],
.${mount}.btn {
	transition: all .2s
}

::-webkit-selection {
	background-color: var(--pl-c);
	color: #FFF
}

::-moz-selection {
	background-color: var(--pl-c);
	color: #FFF
}

::selection {
	background-color: var(--pl-c);
	color: #FFF
}

input::-webkit-selection,textarea::-webkit-selection {
	background-color: rgba(100,100,100,.4);
	color: rgba(0,0,0,.87)
}

input::-moz-selection,textarea::-moz-selection {
	background-color: rgba(100,100,100,.4);
	color: rgba(0,0,0,.87)
}

input::-moz-selection,textarea::-moz-selection {
	background-color: rgba(100,100,100,.4);
	color: rgba(0,0,0,.87)
}

input::selection,textarea::selection {
	background-color: rgba(100,100,100,.4);
	color: rgba(0,0,0,.87)
}

/* 适配（改）百度网盘会员青春版 */
a.downloadSubtitle,
button.downloadSubtitle {
	background-color: var(--pl-c);
	transition: all .2s
}

a.downloadSubtitle:hover,
button.downloadSubtitle:hover {
	background-color: var(--pl-c-d0)
}

a.downloadSubtitle:disabled,
button.downloadSubtitle:disabled {
	background-color: var(--pl-c-d0)
}

/* 哪里都没用到的 RGB!
*:not(section,div) {animation: RGB 10s linear infinite}
@keyframes RGB {
	0% {
		filter: hue-rotate(0deg);
	}
	100% {
		filter: hue-rotate(360deg);
	}
} */
`);
		},

		showInitDialog() {
			base.setValue("setting_init", {code: config.base.num, license: config.base.license, version: info.version});
			location.reload();
		},

		/**
		 * 显示主对话框
		 * @author 油小猴
		 * @author hmjz100
		 * @description 使用 SweetAlert2 显示一个自定义样式的对话框，用于展示信息或操作提示。
		 * @param {String} title - 对话框标题
		 * @param {String} html - 对话框内容的 HTML 字符串
		 * @param {String} footer - 对话框底部说明文字
		 */
		showMainDialog(title, html, footer) {
			Swal.fire({
				...temp.swalDefault,
				title,
				html,
				footer: `${footer}<p>${config.base.dom.footer}</p>`,
				customClass: {
					popup: "pl-popup",
					header: "pl-header",
					title: "pl-title",
					closeButton: "pl-close",
					content: "pl-content",
					input: `${mount} input`,
					footer: "pl-footer"
				},
				confirmButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg> 关闭`,
				showCloseButton: true,
				allowOutsideClick: false,
				allowEscapeKey: false,
				allowEnterKey: false,
				willClose: () => {
					base._resetAllData();
				},
			});
		},

		/**
		 * 等待指定元素加载完成并执行回调
		 * @author hmjz100
		 * @description 监听 DOM 元素是否出现，若未出现则每隔一段时间重试，直到找到为止。
		 * 支持在 iframe 内部查找元素，适用于异步加载场景。
		 * @param {String} selectorElem - 要等待的目标元素选择器
		 * @param {Function} actionFunction - 找到元素后执行的回调函数，接收 jQuery 元素作为参数，返回 true 可以不再继续寻找
		 * @param {Boolean} [bWaitOnce=false] - 是否只执行一次回调，默认为 false，如果不设置为 true 的话需要自行判断是否对元素进行操作
		 * @param {String} [iframeSelector] - 若目标元素位于 iframe 中，传入 iframe 的选择器
		 * @param {String} [controlKey] - 控制唯一性的键名，用于避免重复处理
		 */
		waitForKeyElements(selectorElem, actionFunction, bWaitOnce, iframeSelector, controlKey) {
			// 初始化管理器
			const manager = this.waitForKeyElements.manager || (
				this.waitForKeyElements.manager = {
					observers: new WeakMap(),
					tasks: new Map(),
					instanceCounter: 0
				}
			);
			const targetDoc = iframeSelector
				? $(iframeSelector).get(0)?.contentDocument
				: document;
			if (!targetDoc) return; // 无效文档直接返回
			// 生成唯一控制键
			controlKey = controlKey || `wkfe_${manager.instanceCounter++}`;
			// 清理重复任务
			const existingTask = manager.tasks.get(controlKey);
			if (existingTask) {
				existingTask.observer.disconnect();
				manager.tasks.delete(controlKey);
			}
			// 创建MutationObserver回调
			const processElements = () => {
				const elements = $(selectorElem, targetDoc);
				let foundActive = false;
				elements.each((_, el) => {
					const jEl = $(el);
					const isproc = jEl.data(controlKey);
					if (isproc) return true; // 跳过已处理元素
					const cancelAction = actionFunction(jEl);
					if (cancelAction) {
						foundActive = true;
					} else if (bWaitOnce) {
						jEl.data(controlKey, true); // 标记已处理
					}
				});
				// 一次性任务且找到有效元素时清理
				if (bWaitOnce && foundActive) {
					observer.disconnect();
					manager.tasks.delete(controlKey);
				}
			};
			// 创建Observer实例
			const observer = new MutationObserver(processElements);
			// 配置并启动观察
			observer.observe(targetDoc.documentElement, {
				childList: true,
				subtree: true,
				attributes: true,
				characterData: true
			});
			// 注册任务
			manager.tasks.set(controlKey, {
				observer,
				targetDoc
			});
			// 立即执行初始检查
			processElements();
		},
	};

	// 下载函数
	const download = {
		// 复用每个网盘的取链逻辑。不从页面 data-* 属性读取要交给下载器的地址或凭据。
		fluxPayload(index, configs) {
			const state = this.state(index, configs);
			if (!state) throw new Error("请重新获取链接");
			const { files, get, headers } = state;
			const file = files[index];
			if (get.dir(file)) throw new Error("请打开文件夹后选择文件");
			const raw = get.link(file);
			let url;
			try { url = new URL(raw); } catch { throw new Error("链接无效，请重新获取"); }
			if (!/^https?:$/.test(url.protocol) || url.username || url.password || /[\r\n]/.test(raw)) {
				throw new Error("不支持的下载链接");
			}

			const normalized = base.standHeaders(headers, true, false);
			const cookies = normalized.Cookie || "";
			// 只有夸克、UC 的适配器需要 Cookie。拒绝把登录信息传给其他站点。
			const matches = domain => url.hostname === domain || url.hostname.endsWith("." + domain);
			if (cookies) {
				const domain = temp.main === $quark ? "quark.cn" : temp.main === $uc ? "uc.cn" : "";
				if (!domain || !matches(domain) || url.protocol !== "https:" || url.port) {
					throw new Error("下载域名与网盘不符");
				}
			}
			if (temp.main === $baidu && url.searchParams.has("access_token") &&
				(url.protocol !== "https:" || !(matches("baidu.com") || matches("baidupcs.com")))) {
				throw new Error("百度下载域名不匹配");
			}
			const extra = {};
			for (const name of ["User-Agent", "Accept", "Sec-Ch-Ua"]) {
				const value = normalized[name];
				if (typeof value === "string" && value && !/[\r\n]/.test(value)) extra[name] = value;
			}
			const size = Number(get.size(file));
			const filename = String(get.name(file) || "").split(/[\\/]/).pop();
			if (!filename || filename === "." || filename === "..") throw new Error("文件名无效");
			return {
				url: raw, filename,
				fileSize: Number.isSafeInteger(size) && size > 0 ? size : undefined,
				referrer: location.origin + "/", cookies, headers: extra
			};
		},

		// /ping 不带令牌。/download 走与官方扩展相同的接管流程，不指定目录，不使用直接建任务的 RPC。
		fluxRequest(settings, payload) {
			const endpoint = "http://127.0.0.1:" + settings.port + (payload ? "/download" : "/ping");
			const headers = { "X-FluxDown-Client": "FluxSwift" };
			if (payload) {
				headers["Content-Type"] = "application/json";
				if (settings.token) headers["X-FluxDown-Token"] = settings.token;
			}
			return new Promise((resolve, reject) => {
				const fail = msg => reject(new Error(msg));
				const interrupted = () => fail(payload ? "未收到回执，请先检查 FluxDown" : "请启动 FluxDown 并检查端口");
				try {
					base.xmlHttpRequest({
						url: endpoint, method: payload ? "POST" : "GET", headers,
						data: payload ? JSON.stringify(payload) : undefined,
						responseType: "json", anonymous: true, withCredentials: false, redirect: "error",
						timeout: payload ? 12000 : 3000,
						onerror: interrupted, onabort: interrupted, ontimeout: interrupted,
						onload({ status, response, finalUrl }) {
							if (finalUrl && finalUrl !== endpoint) return fail("接管地址异常");
							if (status === 401 || status === 403) return fail("请检查 FluxDown 访问令牌或权限");
							if (status === 404 && payload) return fail("请开启浏览器脚本接管");
							if (status !== 200) return fail("FluxDown 请求失败 (HTTP " + status + ")");
							if (!payload && response?.app !== "FluxDown") return fail("端口未连接到 FluxDown");
							if (response?.success !== true) return fail("FluxDown 未受理请求");
							resolve();
						}
					});
				} catch { interrupted(); }
			});
		},

		// 列表只保留选中时的文件信息，点击某一行才向网盘请求该文件的直链。
		async resolveFluxFile(selection, index) {
			const [files, { provider, isCurrent }] = selection;
			const file = files[index];
			if (!file || !isCurrent()) throw new Error("页面已变更，请重新选择文件");
			const result = await provider.getLink([file]);
			if (!isCurrent()) throw new Error("页面已变更，请重新选择文件");
			if (result?.[0]?.length !== 1) throw new Error("获取链接失败，请重试");
			const resolved = result[0][0];
			if (file.fid && resolved.fid && file.fid !== resolved.fid) throw new Error("返回的文件不匹配，请重新选择");
			return this.fluxPayload(0, result);
		},

		async quickFlux(root) {
			const bar = base.toolbars.get(root);
			if (!bar?.only || bar.busy || !base.fluxSettings().only) return;
			const provider = temp.main;
			const page = temp.page;
			const href = location.href;
			if (!bar.direct) {
				return message.info(page === "share" ? "请先保存到自己的网盘，再选择文件下载" : "请进入个人网盘后选择文件下载");
			}
			if (provider === $aliyun && document.querySelector(config.$aliyun.mount.grid)) {
				return message.info("请先切换到列表视图，再选择文件下载");
			}
			bar.busy = true;
			root.setAttribute("aria-busy", "true");
			const isCurrent = () => location.href === href && temp.main === provider &&
				temp.page === page && base.fluxSettings().only;
			const active = () => root.isConnected && bar.only && isCurrent();
			try {
				const selected = await provider.getSelectedList();
				if (!active()) return;
				if (!selected?.length) throw new Error("请先勾选要下载的文件");
				const get = provider.selectionFields;
				const files = selected.filter(file => !get.dir(file));
				if (!files.length) throw new Error("请打开文件夹后选择文件");
				const selection = [this.copySelection(files), { get, provider, isCurrent }];
				temp.mode = "fluxdown";
				if (selected.length > 1) {
					temp.files = selection;
					const note = files.length < selected.length ? "已跳过文件夹。" : "";
					base.showMainDialog(config.base.dom.method.fluxdown.title, this.generateDOM(),
						`<p>${note}点击「获取并下载」后，在 FluxDown 中确认保存目录。</p>`);
					return;
				}
				const payload = await this.resolveFluxFile(selection, 0);
				if (!active()) return;
				const settings = base.fluxSettings();
				await this.fluxRequest(settings);
				if (active()) await this.fluxRequest(settings, payload);
			} catch (err) {
				if (active()) message.error(base.escapeHTML(this.fluxError(err)));
			} finally {
				bar.busy = false;
				root.removeAttribute("aria-busy");
			}
		},

		fluxError(err) {
			const text = String(err?.message || "").replace(/<br\s*\/?>/gi, " ").trim();
			return !text || /https?:\/\/|access_token|cookie/i.test(text) ? "获取链接或推送失败，请重试" : text;
		},

		async sendFlux(target, all) {
			const panel = target.closest(".pl-popup");
			if (!panel.length || panel.data("sending")) return;
			const rows = panel.find('[action="sendto"][type="fluxdown"]');
			const group = panel.find('[action="all"][type="sendto.fluxdown"]');
			const pending = (all ? rows : target).filter((_, el) => !el.disabled && el.style.display !== "none");
			if (!pending.length) return;
			const settings = base.fluxSettings();
			const selection = temp.files;
			panel.data("sending", true);
			rows.add(group).prop("disabled", true);
			let current = target;
			current.removeClass("danger").text("正在连接…");
			try {
				await download.fluxRequest(settings);
				// 0.6.x 的 /download/batch 会丢失逐个文件的名称和大小，故逐条加入桌面确认队列。
				for (const button of pending) {
					if (!button.isConnected || temp.files !== selection) break;
					current = $(button);
					const index = Number(current.closest(".item").attr("data-index"));
					current.removeClass("danger").text("正在获取链接…");
					const payload = selection[1].provider
						? await this.resolveFluxFile(selection, index)
						: this.fluxPayload(index, selection);
					if (!button.isConnected || temp.files !== selection) break;
					current.text("正在推送…");
					await download.fluxRequest(settings, payload);
					current.data("sent", true).addClass("success").text("已推送至 FluxDown")
						.attr("title", "如已取消，可关闭弹窗后重新获取链接");
				}
			} catch (err) {
				current.addClass("danger").text(this.fluxError(err));
			} finally {
				panel.removeData("sending");
				rows.each((_, el) => { el.disabled = !!$(el).data("sent"); });
				const left = rows.filter(":enabled").length;
				group.prop("disabled", !left);
				if (!group.hasClass("danger")) group.text(left ? "推送剩余 " + left + " 项至 FluxDown" : "已全部推送至 FluxDown");
			}
		},


		// 按行取链时只修改文件副本，不重新读取页面选区或替换当前列表。
		copySelection(selection) {
			return Array.isArray(selection) ? selection.map(file => ({ ...file })) : null;
		},
		finishLinks(selection, result) {
			if (Array.isArray(selection)) return result;
			temp.files = result;
			const method = config.base.dom.method[temp.mode];
			base.showMainDialog(method.title, download.generateDOM(), method.footer);
		},
		state(index, configs = temp.files) {
			index = Number(index);
			if (isNaN(index) || base.isType(configs) !== "array" || configs?.length !== 2) return false;
			const files = (Array.isArray(configs[0]) ? configs[0] : []);
			if (!files.length || !files?.[index]) return false;
			return base.isType(configs[1]) === "object" ? { files, ...configs[1] } : {};
		},
		async copy(target, content) {
			const originalHtml = target.html();
			if (content) {
				await base.setClipboard(content);
				target.html(`<svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"/></svg>复制成功`).animate({ opacity: "0.5" }, "slow");
				await base.sleep(2000);
				target.css("opacity", "");
				target.html(originalHtml);
			}
		},
		/**
		 * 添加页面元素监听
		 * @author 油小猴
		 * @author hmjz100
		 * @description 详见代码
		 */
		addPageListener() {
			$doc.on("click", `.${mount}.btn[action="download"]`, async (e) => {
				e.preventDefault();
				const target = $(e.currentTarget);
				const item = target.closest(".item");
				const index = Number(item.data("index"));
				const type = target.attr("type");
				const downing = item.find(".downing");

				switch (type) {
					case "normal": {
						// 直接下载：通过隐形 iframe 访问下载链接
						if (target.data("state") === "processing") return;
						target.data("state", "processing");
						const state = download.state(index);
						if (!state) { target.removeData("state"); return; }
						const { files, get } = state;
						const link = get.link(files[index]);
						if (!link) { target.removeData("state"); return; }
						// 在 ${mount}.${mount} 元素中追加隐形 iframe
						const iframe = $("<iframe/>", { src: link, css: { display: "none" } });
						temp.mount.append(iframe);
						let cleaned = false;
						const cleanup = () => { if (cleaned) return; cleaned = true; iframe.remove(); target.removeData("state"); };
						iframe.on("load", cleanup);
						setTimeout(cleanup, 5000);
						break;
					}
					case "enhance": {
						// 增强下载：带进度跟踪的分块下载
						if (target.data("state") === "processing") return;
						target.data("state", "processing");
						const state = download.state(index);
						if (!state) { target.removeData("state"); return; }
						const { files, get, headers, dom } = state;
						const file = files[index];
						const link = get.link(file);
						const name = get.name(file);
						const size = get.size(file);
						base._resetData(index);
						const $downing = () => $(`.${mount}.main .item[data-index="${index}"] .downing`);  // 通过 index 实时查找 downing 元素（兼容 DOM 重建后的异步回调）
						temp.downing[index] = { status: "downloading", progress: 0, text: "正在加载..." };  // 记录下载状态，供 generateDOM 重建后恢复
						// UI 初始化：隐藏按钮、显示进度条
						item.find(`[action="download"][type="enhance"], [action="download"][type="normal"], [action="sendto"][type="idm"], [action="sendto"][type="fluxdown"], [action="copy"]`).hide();
						$downing().find('[type="stop"]').show();
						$downing().show();
						base.download(link, headers, {
							index: String(index), name, size,
							onProgress: (data) => {
								const dprog = Math.min(data.progress, 100);
								const text = `${dprog.toFixed(2)}% | 已载:${base.sizeFormat(data.loaded)} | 速度:${data.speedText} | 剩余:${data.etaText}`;
								$downing().find(".progress-bar").css("--width", `${dprog}%`);
								$downing().find(".text").text(text);
								temp.downing[index] = { status: "downloading", progress: dprog, loaded: data.loaded, speedText: data.speedText, etaText: data.etaText, text };
							}
						}).then(async (res) => {
							temp.downing[index] = { status: "done", text: `下载完成~ 浏览器下载框应该弹出来了哦~`, background: "#55af28" };
							$downing().find(".foreground").css("background", "#55af28");
							base.blobDownload(res.response, name);
							await base.sleep(1000);
							$downing().find('[type="stop"]').hide();
							$downing().find('[type="back"]').show();
							$downing().find(".text").html(`下载完成~ 浏览器下载框应该弹出来了哦~`);
						}).catch(async (error) => {

							$downing().find('[type="stop"]').hide();
							$downing().find('[type="back"]').show();
							$downing().find(".progress-bar").css("--width", "100%");
							$downing().find(".foreground").css("background", "#cc3235");
							let estatus = `QAQ 下载出错~`;
							if (dom?.download?.error) estatus += dom.download.error(error);
							temp.downing[index] = { status: "error", text: estatus, background: "#cc3235", whiteSpace: "break-spaces" };
							$downing().find(".text").html(estatus).css("white-space", "break-spaces");
						});
						break;
					}
					case "stop": {
						// 取消下载
						if (temp.request[index]) {
							temp.request[index].abort();
							downing.find(".text").text("正在取消...");
							downing.find(".progress-bar").css("--width", "100%");
							await base.sleep(1050);
							downing.find('[type="back"]').click();
						}
						break;
					}
					case "back": {
						// 返回：恢复 UI 至初始状态
						delete temp.downing[index];  // 用户主动返回，清除状态记录
						downing.find(".text").text("正在加载...").css("white-space", "");
						downing.find(".foreground").css("background", "");
						downing.find(".progress-bar").css("--width", "");
						item.find(`[action="download"][type="enhance"], [action="download"][type="normal"]`).show().removeData("state");
						downing.hide();
						downing.find('[type="stop"], [type="back"]').hide();
						item.find(`[action="sendto"][type="idm"], [action="sendto"][type="fluxdown"], [action="copy"]`).show();
						break;
					}
					default: break;
				}
			});

			$doc.on("click", `.${mount}.btn[action="sendto"][type]`, async (e) => {
				e.preventDefault();
				const target = $(e.currentTarget);
				if (target.attr("type") === "fluxdown") {
					if (e.originalEvent?.isTrusted) await download.sendFlux(target, false);
					return;
				}
				const item = target.closest(".item");
				const index = Number(item.data("index"));
				const type = target.attr("type");
				const originalHtml = target.html();
				const state = download.state(index);
				if (!state || target.data("state") === "processing") return;
				target.data("state", "processing");

				target.find(".pl-icon").remove();
				target.find(".pl-loading").remove();
				target.prepend(base.createLoading());

				const { files, get, headers } = state;
				const file = files[index];
				const link = get.link(file);
				const name = get.name(file);
				const size = get.size(file);

				let res = "fail";
				try {
					switch (type) {
						case "idm": res = await download.tools.sendTo.idm(link, name, size, headers); break;
						case "aria2": res = await download.tools.sendTo.aria2(link, name, headers); break;
						case "bitcomet": res = await download.tools.sendTo.bitcomet(link, name, headers); break;
						case "abdm": res = await download.tools.sendTo.abdm(link, name, headers); break;
						default: break;
					}
				} catch {
					res = "fail";
				}
				if (res === "success") {
					target.removeClass("danger success").addClass("success").html(`<svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"></use></svg> 发送成功啦~`).animate({ opacity: "0.5" }, "slow");
				} else {
					target.addClass("danger").text("发送失败！请检查网络及配置").animate({ opacity: "0.5" }, "slow");
				}
				await base.sleep(3000);
				target.removeClass("danger success").removeData("state").html(originalHtml).css("opacity", "");
			});

			$doc.on("click", `.${mount}.btn[action="aria2"][type]`, (e) => {
				e.preventDefault();
				const target = $(e.currentTarget);
				const type = target.attr("type");
				const server = base.getValue("setting_aria2_rpc").find(i => i.default);
				const isHttps = server.domain.startsWith("https://");
				switch (type) {
					case "youxiaohou": {
						const url = `${isHttps ? "https" : "http"}://d.youxiaohou.com/?rpc=${base.encodeBase(JSON.stringify({ domain: server.domain, port: server.port }))}#${server.token}`;
						GM_openInTab(url, { active: true, insert: true, setParent: true });
						break;
					}
					case "ariang": {
						const url = `${isHttps ? "https" : "http"}://ariang.mayswind.net/latest/#!/settings/rpc/set?protocol=${isHttps ? "wss" : "ws"}&host=${server.domain.replace(/^(https?:\/\/)/, "")}&port=${server.port}&interface=${server.path.replace(/^\//, "")}&secret=${server.token}`;
						GM_openInTab(url, { active: true, insert: true, setParent: true });
						break;
					}
					default: break;
				}
			});
			$doc.on("click", `.${mount}.btn[action="all"][type]`, async (e) => {
				e.preventDefault();
				const target = $(e.currentTarget);
				if (target.attr("type") === "sendto.fluxdown") {
					if (e.originalEvent?.isTrusted) await download.sendFlux(target, true);
					return;
				}
				const originalHtml = target.html();
				const _type = target.attr("type");
				const action = _type.split(".")[0];
				const type = _type.split(".")?.[1] || "";
				if (target.data("state") === "processing") return;
				target.data("state", "processing");
				const targets = $(`[action="${action}"][type="${type}"]`);
				if (targets.length) targets.each(async (index, element) => {
					if ($(element).css("display") !== "none" && $(element).data("state") !== "processing") $(element).click();
					if (index < targets.length - 1) await base.sleep(100);
				});
				target.html(`<svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"></use></svg> 开始执行，详情见上方哦~`).animate({ opacity: "0.5" }, "slow");
				await base.sleep(2000);
				target.removeData("state").css("opacity", "").html(originalHtml);
			});

			$doc.on("click", `.${mount}[action="copy"][type]`, async (e) => {
				e.preventDefault();
				const target = $(e.currentTarget);
				const item = target.closest(".item");
				const index = Number(item.data("index"));
				const _type = target.attr("type");
				const originalHtml = target.html();

				// 仅处理以 "file" 或 "all.file" 开头的类型
				const isAll = _type.startsWith("all.file");
				if (!isAll && !_type.startsWith("file")) return;

				const state = download.state(isAll ? 0 : index);
				if (!state || target.data("state") === "processing") return;
				target.data("state", "processing");
				const { files, get, headers } = state;

				// 解析子类型，确定待处理的文件索引列表（all 时为全部非目录文件）
				const subType = isAll ? _type.replace(/^all\.file\./, "") : _type.replace(/^file\./, "");
				const indices = isAll ? files.map((v, i) => i).filter(i => !get.dir(files[i])) : [index];

				// 按子类型生成每行内容（每行一个）
				const lines = [];
				for (const i of indices) {
					const file = files[i];
					const link = get.link(file);
					const name = get.name(file);
					let line = "";
					switch (subType) {
						case "link": line = link; break;
						case "name": line = name; break;
						case "cmd.curl": line = download.tools.convertTo.curl(link, name, headers); break;
						case "cmd.aria2": line = download.tools.convertTo.aira2(link, name, headers); break;
						case "cmd.bitcomet": line = download.tools.convertTo.bitcomet(link, name, headers); break;
						default: break;
					}
					if (line) lines.push(line);
				}

				if (lines.length) {
					await base.setClipboard(lines.join("\r\n"));
					target.html(`<svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"/></svg> 复制成功`).animate({ opacity: "0.5" }, "slow");
					await base.sleep(2000);
				}
				target.removeData("state").css("opacity", "").html(originalHtml);
			});
		},
		/**
		 * 创建用于下载页面的 HTML
		 * @author 油小猴
		 * @author hmjz100
		 * @returns {String} 生成的 HTML 内容
		 * @description 详见代码
		 */
		generateDOM(keepDowning = false) {
			const state = this.state(false);
			if (!state) throw new Error("提示：<br/>配置解析失败~");
			const { files, get, headers, dom } = state;
			if (!files.length) throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
			if (!keepDowning) base._resetAllData(true);

			const content = $(`<div><div class="${mount} main"></div><div class="${mount} extra"></div></div>`);
			let allLink = [];
			files.forEach((v, i) => {
				if (get.dir(v)) return;
				const name = base.escapeHTML(get.name(v));
				const size = get.size(v);
				const link = state.provider ? null : get.link(v);
				if (temp.mode === "fluxdown") {
					const action = state.provider || (typeof link === "string" && /^https?:\/\//i.test(link))
						? `<button action="sendto" type="fluxdown" class="link ${mount} btn flux mini"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-up"/></svg>${state.provider ? "获取并下载" : "推送至 FluxDown"}</button>`
						: '<span class="message">无法获取直链，请重新选择文件</span>';
					content.find(`.${mount}.main`).append(`<div class="item fs-file" data-index="${i}">
						<div class="name ${mount} tip"><div class="name">${name}</div><div class="size">${base.sizeFormat(size)}</div></div>
						${action}
					</div>`);
					return;
				}
				const mirrors = base.isType(get.mirror) !== "undefined" ? get.mirror(get.link(v)) : undefined;
				if (!link || !link.includes("http")) {
					content.find(`.${mount}.main`).append(`<div class="item">
						<div class="name ${mount} tip" data-size="${size}"><div class="name">${name}</div><div class="size">${base.sizeFormat(size)}</div></div>

						<div class="message">${link ? base.escapeHTML(link) : "获取下载地址失败，刷新网页后再试试吧~"}</div>
					</div>`)
				} else {
					if (temp.mode === "api") {
						allLink.push(link);
						content.find(`.${mount}.main`).append(`<div class="item" data-index="${i}">
							<div class="name ${mount} tip"><div class="name">${name}</div><div class="size">${base.sizeFormat(size)}</div></div>

							<button action="download" type="enhance" class="link ${mount} btn default mini tip" data-title="${config.base.dom.method.api.enhance}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg>增强下载 (Beta)</button>

							<button action="download" type="normal" class="link ${mount} btn info mini tip" data-title="${config.base.dom.method.api.normal}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg>直接下载</button>

							<button action="sendto" type="fluxdown" class="${mount} btn flux mini"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-up"/></svg>推送至 FluxDown</button>

							<button action="sendto" type="idm" class="${mount} btn default mini tip" data-title="${config.base.dom.method.api.idm}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-up"/></svg><span>推送至 IDM (Beta)</span></button>

							<button action="copy" type="file.name" class="${mount} btn success mini tip" data-title="${config.base.dom.copy.name}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-copy"/></svg>复制名称</button>

							<button action="copy" type="file.link" class="${mount} btn warning mini tip" data-title="${config.base.dom.copy.link}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-copy"/></svg>复制地址</button>

							<div class="downing" style="display:none">
								<div class="${mount} progress-bar">
									<div class="foreground"><span class="text">正在加载...</span></div>
									<div class="background"><span class="text">正在加载...</span></div>
								</div>
								<button action="download" type="stop" class="${mount} btn danger mini"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg>取消下载</button>
								<button action="download" type="back" class="${mount} btn info mini" style="display:none"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg>返回</button>
							</div>
						</div>`);
					}
					if (temp.mode === "curl") {
						const finalink = download.tools.convertTo.curl(link, get.name(v), headers);
						allLink.push(finalink);
						content.find(`.${mount}.main`).append(`<div class="item" data-index="${i}">
							<div class="name ${mount} tip" data-size="${size}"><div class="name">${name}</div><div class="size">${base.sizeFormat(size)}</div></div>

							<a action="copy" type="file.cmd.curl" class="link ${mount} tip" data-title="${config.base.dom.copy.curl}">${base.escapeHTML(finalink)}<br/><svg class="pl-icon"><use xlink:href="#pl-icon-fa-copy"/></svg>复制 ${name} 下载命令行</a>
						</div>`);
					}
					if (temp.mode === "aria2") {
						const finalink = download.tools.convertTo.aira2(link, get.name(v), headers);
						allLink.push(finalink);
						content.find(`.${mount}.main`).append(`<div class="item" data-index="${i}">
							<div class="name ${mount} tip" data-size="${size}"><div class="name">${name}</div><div class="size">${base.sizeFormat(size)}</div></div>

							<button action="sendto" type="aria2" class="link ${mount} btn default mini"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-up"/></svg><span>推送地址到 Aria2 下载器</span></button>

							<button action="copy" type="file.cmd.aria2" class="${mount} btn info mini tip" data-title="${config.base.dom.copy.aria2}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-copy"/></svg>复制下载命令行</button>
						</div>`);
					}
					if (temp.mode === "bitcomet") {
						const finalink = download.tools.convertTo.bitcomet(link, get.name(v), headers);
						allLink.push(finalink);
						content.find(`.${mount}.main`).append(`<div class="item" data-index="${i}">
							<div class="name ${mount} tip" data-size="${size}"><div class="name">${name}</div><div class="size">${base.sizeFormat(size)}</div></div>

							<a href="${base.escapeHTML(finalink)}" class="link ${mount} btn default mini tip" data-title="${config.base.dom.method.bitcomet.normal}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg>使用 BC 地址下载</a>

							${mirrors ? `<button action="copy" type="file.link.mirrors" class="${mount} btn success mini tip" data-title="${config.base.dom.copy.mirrors}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-copy"/></svg>复制镜像</button>` : ""}

							<button action="sendto" type="bitcomet" class="${mount} btn info mini tip" data-title="${config.base.dom.method.bitcomet.sendto}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-up"/></svg><span>推送至下载器</span></button>
						</div>`);
					}
					if (temp.mode === "abdm") {
						content.find(`.${mount}.main`).append(`<div class="item" data-index="${i}">

							<div class="${mount} name tip" data-size="${size}"><div class="name">${name}</div><div class="size">${base.sizeFormat(size)}</div></div>

							<button action="sendto" type="abdm" class="link ${mount} btn default mini"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-up"/></svg><span>推送地址到 ABDM 下载器</span></button>
						</div>`);
					}
				}
			});
			allLink = (allLink ? allLink.join("\r\n") : "")
			if (temp.mode === "api") {
				const rpc = base.getValue("setting_idm_rpc");
				if (files.length >= 2) content.find(`.${mount}.extra`).append(`<button action="all" type="download.enhance" class="${mount} btn default mini tip" data-title="${config.base.dom.method.api.enhance}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg>全部增强下载 (Beta)</button>

					<button action="all" type="sendto.idm" class="${mount} btn default mini tip" data-title="${config.base.dom.method.api.idm}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-up"/></svg>全部推送至 IDM (Beta)</button>`);

				content.find(`.${mount}.extra`).append(`<button action="settings" type="idm" class="${mount} btn warning mini tip" data-title="${rpc}" data-back-to-downloads="true"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg>修改 IDM 服务参数</button>`);

				if (files.length >= 2) content.find(`.${mount}.extra`).append(`<button action="copy" type="all.file.link" class="${mount} btn warning mini api tip" data-title="${config.base.dom.copy.all.link}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-copy"/></svg>复制全部地址</button>`);
			} else if (temp.mode === "curl") {
				content.find(`.${mount}.extra`).append(`<button action="settings" type="curl" class="${mount} btn warning mini tip" data-title="${temp.terminalType[base.getValue("setting_curl_terminal")]}" data-back-to-downloads="true"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg>修改终端类型</button>`);

				if (files.length >= 2) content.find(`.${mount}.extra`).append(`<button action="copy" type="all.file.cmd.curl" class="${mount} btn default mini curl tip" data-title="${config.base.dom.copy.all.curl}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-copy"/></svg>复制全部命令行</button>`);
			} else if (temp.mode === "aria2") {
				const rpc = base.getValue("setting_aria2_rpc").find(i => i.default);

				content.find(`.${mount}.extra`).append(`<button action="settings" type="aria2" class="${mount} btn warning mini tip" data-title="${rpc.domain + ":" + rpc.port + rpc.path}" data-back-to-downloads="true"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg>修改服务参数</button>`);

				content.find(`.${mount}.extra`).append(`<button action="aria2" type="youxiaohou" class="${mount} btn success mini tip" data-title="${config.base.dom.method.aria2.manager.youxiaohou}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-list-check"/></svg>查看任务 (油小猴)</button>`);

				content.find(`.${mount}.extra`).append(`<button action="aria2" type="ariang" class="${mount} btn success mini tip" data-title="${config.base.dom.method.aria2.manager.ariang}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-list-check"/></svg>查看任务 (AriaNg)</button>`);

				if (files.length >= 2) content.find(`.${mount}.extra`).append(`<button action="all" type="sendto.aria2" class="${mount} btn default mini"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-up"/></svg>全部推送至下载器</button>`);

				if (files.length >= 2) content.find(`.${mount}.extra`).append(`<button action="copy" type="all.file.cmd.aria2" class="${mount} btn info mini tip" data-title="${config.base.dom.copy.all.aria2}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-copy"/></svg>复制全部命令行</button>`);
			} else if (temp.mode === "bitcomet") {
				const rpc = base.getValue("setting_bitcomet_rpc").find(i => i.default);

				content.find(`.${mount}.extra`).append(`<button class="${mount} btn warning mini tip" data-title="${rpc.domain + ":" + rpc.port + rpc.path}" data-back-to-downloads="true"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg>修改服务参数</button>`);

				if (files.length >= 2) content.find(`.${mount}.extra`).append(`<button action="copy" type="all.file.cmd.bitcomet" class="${mount} btn default mini tip" data-title="${config.base.dom.copy.all.bitcomet}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-copy"/></svg>复制全部 BC 地址</button>`);
				if (files.length >= 2) content.find(`.${mount}.extra`).append(`<button action="all" type="sendto.bitcomet" class="${mount} btn info mini tip" data-title="${config.base.dom.method.bitcomet.sendto}"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-up"/></svg>全部推送至下载器</button>`);
			} else if (temp.mode === "abdm") {
				const rpc = base.getValue("setting_abdm_rpc").find(i => i.default);

				content.find(`.${mount}.extra`).append(`<button action="settings" type="abdm" class="${mount} btn warning mini tip" data-title="${rpc.domain + ":" + rpc.port}" data-back-to-downloads="true"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg>修改服务参数</button>`);
				if (files.length >= 2) content.find(`.${mount}.extra`).append(`<button action="all" type="sendto.abdm" class="${mount} btn default mini"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-up"/></svg>全部推送至下载器</button>`);
			}
			if (content.find('[action="sendto"][type="fluxdown"]').length > 1) {
				content.find(`.${mount}.extra`).prepend(`<button action="all" type="sendto.fluxdown" class="${mount} btn flux mini"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-up"/></svg>全部推送至 FluxDown</button>`);
			}
			function updateTooltip($element, value) {
				if (!value) return;
				$element.addClass(`${mount} tip`);
				if (value.startsWith("+")) {
					// 追加模式：去掉开头的 "+"，然后拼接到现有 data-title
					const newValue = value.substring(1);
					const existingTitle = $element.attr("data-title") || "";
					$element.attr("data-title", existingTitle + newValue);
				} else {
					// 替换模式
					$element.attr("data-title", value);
				}
			}
			if (dom?.tooltip?.enhance) updateTooltip(content.find(`[action="download"][type="enhance"]`), dom.tooltip.enhance);
			if (dom?.tooltip?.normal) updateTooltip(content.find(`[action="download"][type="normal"]`), dom.tooltip.normal);
			if (dom?.tooltip?.copy) updateTooltip(content.find(`[action="copy"]`), dom.tooltip.copy);
			if (dom?.tooltip?.filename) updateTooltip(content.find(`[action="copy"][type="file.name"]`), dom.tooltip.filename);
			// 恢复下载状态：遍历 temp.downing，对每个 index 重建 UI 状态
			const restoreDowning = (idx, st) => {
				const $item = content.find(`.item[data-index="${idx}"]`);
				if (!$item.length) return;
				$item.find(`[action="download"][type="enhance"], [action="download"][type="normal"], [action="sendto"][type="idm"], [action="sendto"][type="fluxdown"], [action="copy"]`).hide();
				$item.find(".downing").show();
				if (st.status === "downloading") {
					$item.find('[type="stop"]').show();
					$item.find('[type="back"]').hide();
					$item.find(".progress-bar").css("--width", `${st.progress}%`);
					$item.find(".text").text(st.text);
				} else if (st.status === "done") {
					$item.find('[type="stop"]').hide();
					$item.find('[type="back"]').show();
					$item.find(".foreground").css("background", st.background);
					$item.find(".text").html(st.text);
				} else if (st.status === "error") {
					$item.find('[type="stop"]').hide();
					$item.find('[type="back"]').show();
					$item.find(".progress-bar").css("--width", "100%");
					$item.find(".foreground").css("background", st.background);
					$item.find(".text").html(st.text).css("white-space", st.whiteSpace || "break-spaces");
				}
			};
			Object.entries(temp.downing).forEach(([idx, st]) => restoreDowning(idx, st));
			const html = content.html();
			content.remove();
			return html;
		},
		tools: {
			convertTo: {
				/**
				 * 生成 cURL 下载命令
				 * @author 油小猴
				 * @author hmjz100
				 * @description 根据终端类型生成对应 curl 命令，支持断点续传，自动处理文件名特殊字符
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Object} [headers] - 请求头对象（可选）
				 * @returns {String} 编码后的 curl 命令字符串
				 */
				curl(link, filename, headers) {
					const terminal = base.getValue("setting_curl_terminal");
					filename = base.fixFilename(filename);
					headers = base.standHeaders(headers, true, false);
					let headerStr = "";
					if (headers && base.isType(headers) === "object") {
						const parts = [];
						for (const [key, value] of Object.entries(headers)) {
							// 转义双引号以防止命令行注入/语法错误
							const safeValue = String(value).replace(/"/g, '\\"');
							parts.push(`-H "${key}: ${safeValue}"`);
						}
						if (parts.length > 0) {
							headerStr = " " + parts.join(" ");
						}
					}
					return `${terminal !== "wp" ? "curl" : "curl.exe"} -L -C - "${link}" -o "${filename}"${headerStr}`;
				},
				/**
				 * 生成 Aria2 下载命令
				 * @author 油小猴
				 * @author hmjz100
				 * @description 将地址转换为 Aria2 格式命令，自动处理文件名特殊字符
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Object} [headers] - 请求头对象（可选）
				 * @returns {String} 编码后的 aria2c 命令字符串
				 */
				aira2(link, filename, headers) {
					filename = base.fixFilename(filename);
					headers = base.standHeaders(headers, true, false);
					let headerStr = "";
					if (headers && base.isType(headers) === "object") {
						const parts = [];
						for (const [key, value] of Object.entries(headers)) {
							// 转义内部双引号
							const safeValue = String(value).replace(/"/g, '\\"');
							parts.push(`--header="${key}: ${safeValue}"`);
						}
						if (parts.length > 0) {
							headerStr = " " + parts.join(" ");
						}
					}
					return `aria2c "${link}" --out "${filename}"${headerStr}`;
				},
				/**
				 * 生成 BC 协议下载地址
				 * @author 油小猴
				 * @author hmjz100
				 * @description 将地址转换为 BC 协议格式，自动处理 URL 编码
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Object} [headers] - 请求头对象（可选）
				 * @param {Array} [config] - 自定义参数（可选）
				 * @returns {String} 编码后的 BC 协议 URL
				 */
				bitcomet(link, filename, headers, config) {
					filename = base.fixFilename(filename);
					headers = base.standHeaders(headers, true, false);
					const data = new URLSearchParams();
					if (headers && base.isType(headers) === "object") for (const [key, value] of Object.entries(headers)) {
						switch (key.toLowerCase()) {
							case "referer": data.set("referrer", value); break;
							case "user-agent": data.set("user_agent", value); break;
							case "cookie": data.set("cookie", value); break;
							default: break;
						}
					}
					if (config && base.isType(config) === "object") for (const [key, value] of Object.entries(config)) data.set(key, value);
					const extraParams = data.toString();
					const bc = `AA/${encodeURIComponent(filename)}/?url=${encodeURIComponent(link)}${extraParams ? ("&" + extraParams) : ""}ZZ`;
					return `bc://http/${base.encodeBase(bc)}`;
				},
			},
			sendTo: {
				/**
				 * 发送地址到 IDM 下载器
				 * @author hmjz100
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Number} filesize - 文件大小
				 * @param {Object} [headers] - 请求头对象（可选）
				 * @returns {Promise<"success"|"fail">} 发送态结果
				 */
				async idm(link, filename, filesize, headers = {}) {
					const rpc = base.getValue("setting_idm_rpc");
					if (!this.idm.lock) this.idm.lock = Promise.resolve();
					return this.idm.lock = this.idm.lock.then(async () => {
						headers = base.standHeaders(headers);
						if (!this.idm.seq) this.idm.seq = 1;
						const seq = this.idm.seq;
						const time = Date.now();
						const url = `http://127.0.0.1:1001/client/${rpc}?seq=${seq}`;
						const ext = base.getExtension(filename);
						const headersText = Object.entries(headers).map(([key, value]) => `${key}: ${value}`).join("\n") + "\n"; // 坑1：IDM 对 Header 的解码比较死板，最后不加换行不肯解析
						function format(key, val) {
							if (val === undefined || val === null) return "";
							const strVal = String(val);
							const len = new Blob([strVal]).size; // 坑2：使用 blob.size，而不是 length
							let final = `${key}=${len}`;
							if (len > 0) final += `:${strVal}`;
							return final;
						};
						const fields = [
							format(4, ext), // 4: 文件类型
							format(6, link), // 6: 下载地址
							format(7, location.origin), // 7: 来源页面（“该文件来自网页”）
							format(11, headersText), // 11: 请求头
							format(100, filename), // 100: 文件名
							format(122, 4), // 122: 代理
						];
						// 坑3：神秘的请求格式
						// MSG# {请求指示} #13#1# {10241/20xx}(是/否 使用扩展提供的文件信息) : {?}(可能是距离扩展启动的时间?) :0: {当前时间戳} :0:1: {2/1}(是/否 优先弹窗，再获取文件信息) : {文件大小} :0,{表单}(格式如上);
						const data = `MSG#${seq}#13#1#10241:${seq + 1000}:0:${time}:0:1:2:${filesize}:0,${fields.join(",")};`;
						const request = base.post(url, data, {}, "text", false);
						const timeout = new Promise((_, reject) => {
							setTimeout(() => {
								if (request.abort) request.abort();
								reject(new Error("timeout"));
							}, 15 * 1000);
						});
						const res = await Promise.race([request, timeout]);
						if (res && res.endsWith(`${seq}:3;`)) {
							this.idm.seq++;
							return "success";
						};
						return "fail";
					});
				},
				/**
				 * 发送地址到 Aria2 下载器
				 * @author 油小猴
				 * @author hmjz100
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Array} [headers] - 请求头对象（可选）
				 * @returns {Promise<"success"|"fail">} 发送态结果
				 */
				async aria2(link, filename, headers) {
					if (!this.aria2.lock) this.aria2.lock = Promise.resolve();
					return this.aria2.lock = this.aria2.lock.then(async () => {
						headers = base.standHeaders(headers);
						const header_parts = [];
						for (const [key, value] of Object.entries(headers)) {
							header_parts.push(`${key}: ${value}`);
						}
						const list = base.getValue("setting_aria2_rpc");
						const selected = list.find(i => i.default);
						const rpc = {
							domain: selected.domain,
							port: selected.port,
							path: selected.path,
							dir: selected.dir,
							token: selected.token
						};
						const url = `${rpc.domain}:${rpc.port}${rpc.path}`;
						const dir = (rpc.dir !== null && rpc.dir !== "") ? rpc.dir : undefined;
						const data = {
							id: new Date().getTime(),
							jsonrpc: "2.0",
							method: "aria2.addUri",
							params: [[link], {
								...(dir !== undefined && dir !== "" ? { dir } : {}),
								...(headers?.["User-Agent"] ? { "user-agent": headers["User-Agent"] } : {}),
								...(headers?.["Referer"] ? { "referer": headers["Referer"] } : { "referer": `${location.origin}/` }),
								out: filename,
								header: header_parts
							}]
						};
						if (rpc.token) data.params.unshift(`token:${rpc.token}`);
						const res = await base.post(url, data, { "Accept": "application/json", "Content-Type": "application/json;charset=UTF-8" }, "json", false);
						if (res.result) return "success";
						return "fail";
					});
				},
				/**
				 * 发送地址到比特彗星下载器
				 * @author hmjz100
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Array} [headers] - 请求头对象（可选）
				 * @param {Array} [config] - 自定义参数（可选）
				 * @returns {Promise<"success"|"fail">} 发送态结果
				 */
				async bitcomet(link, filename, headers, config) {
					if (!this.bitcomet.lock) this.bitcomet.lock = Promise.resolve();
					return this.bitcomet.lock = this.bitcomet.lock.then(async () => {
						headers = base.standHeaders(headers);
						const list = base.getValue("setting_bitcomet_rpc");
						const selected = list.find(i => i.default);
						const rpc = {
							domain: selected.domain,
							port: selected.port,
							path: selected.path,
							dir: selected.dir,
							authName: selected.authName,
							authPass: selected.authPass,
						};
						const url = `${rpc.domain}:${rpc.port}${rpc.path}`;
						const data = new URLSearchParams();
						data.set("url", link);
						if (rpc.dir !== null && rpc.dir !== "") data.set("save_path", rpc.dir);
						data.set("file_name", filename);
						data.set("connection", 200);
						if (headers && base.isType(headers) === "object") for (const [key, value] of Object.entries(headers)) {
							switch (key.toLowerCase()) {
								case "referer": data.set("referrer", value); break;
								case "user-agent": data.set("user_agent", value); break;
								case "cookie": data.set("cookie", value); break;
								default: break;
							}
						}
						if (config && base.isType(config) === "object") for (const [key, value] of Object.entries(config)) data.set(key, value);
						try {
							const res = await base.post(url, data, {
								"Authorization": `Basic ${base.encodeBase(rpc.authName + ":" + rpc.authPass)}`,
								"Content-Type": "application/x-www-form-urlencoded",
								"Cache-Control": "max-age=0",
								"Origin": `${rpc.domain}:${rpc.port}`,
								"Referer": `${rpc.domain}:${rpc.port}/panel/task_add_httpftp`,
							}, "text", false);
							if (res && res.includes("Add task failed!")) return "fail";
							else return "success";
						} catch {
							return "success";
						}
					});
				},
				/**
				 * 发送地址到 AB Download Manager 下载器
				 * @author hmjz100
				 * @param {String} link - 下载地址
				 * @param {String} filename - 文件名
				 * @param {Array} [headers] - 请求头对象（可选）
				 * @returns {Promise<"success"|"fail">} 发送态结果
				 */
				async abdm(link, filename, headers) {
					if (!this.abdm.lock) this.abdm.lock = Promise.resolve();
					return this.abdm.lock = this.abdm.lock.then(async () => {
						headers = base.standHeaders(headers);
						const list = base.getValue("setting_abdm_rpc");
						const selected = list.find(i => i.default);
						const rpc = {
							domain: selected.domain,
							port: selected.port,
							key: selected.key ?? "",
							dir: selected.dir
						};
						const url = `${rpc.domain}:${rpc.port}/start-headless-download`;
						const data = {
							"downloadSource": {
								"name": filename,
								"description": "FluxSwift",
								"link": link,
								"headers": headers
							},
							"name": filename,
							"startDownload": true
						}
						if (headers?.["Referer"]) data["downloadSource"]["downloadPage"] = headers["Referer"];
						if (rpc.dir) data.folder = rpc.dir;
						const res = await base.post(url, data, { "Content-Type": "application/json;charset=UTF-8", "X-Api-Key": rpc.key }, "text", false);
						if (res === "OK") return "success";
						return "fail";
					});
				},
			},
		},
	}

	/**
	 * 百度网盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $baidu = {
		async getToken() {
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取授权状态~</div>`);
			// 获取授权状态
			const authorize = await base.getFinal(config.$baidu.api.getAccessToken, { Origin: "", Referer: "" }, true);
			let accessToken;
			// 判断授权情况
			if (authorize.includes("authorize")) {
				$doc.find(".loading-popup .loading-title").html(`授权获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取授权页面~</div>`);
				// 没授权，先获取授权的页面
				const html = await base.get(config.$baidu.api.getAccessToken, {}, "text", false);
				// 提取页面的发送确认授权的参数
				const bdstoken = html.match(/name="bdstoken"\s+value="([^"]+)"/)?.[1];
				const client_id = html.match(/name="client_id"\s+value="([^"]+)"/)?.[1];
				const data = {
					grant_permissions_arr: "netdisk",
					bdstoken: bdstoken,
					client_id: client_id,
					response_type: "token",
					display: "page",
					grant_permissions: "basic,netdisk"
				};
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在自动确认授权~</div>`);
				// 发送请求达到自动进行授权
				await base.post(config.$baidu.api.getAccessToken, base.stringify(data), { Origin: "", Referer: "", "Content-Type": "application/x-www-form-urlencoded" });
				// 再次获取授权状态
				const res2 = await base.getFinal(config.$baidu.api.getAccessToken, { Origin: "", Referer: "" }, true);
				accessToken = res2.match(/access_token=([^&]+)/)?.[1];
			} else if (authorize.includes("access_token=")) {
				accessToken = authorize.match(/access_token=([^&]+)/)?.[1];
			}
			// 统一处理令牌结果
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			if (accessToken) {
				$doc.find(".loading-popup .swal2-html-container").html(`<div>授权成功，令牌已缓存~</div>`);
				base.setValue("baidu_access_token", accessToken);
				return accessToken;
			} else {
				return ""
			};
		},
		async getShareData() {
			// 前置
			const url = new URL(location.href);
			const locals = unsafeWindow?.locals?.dump?.();

			// 参数们
			const surl = url.pathname.split('/').pop().replace(/^1(.{22})$/, '$1');
			const pwd = localStorage.getItem(`${surl}_pwd`) || localStorage.getItem(`1${surl}_pwd`) || url.searchParams.get('pwd');
			const baidu_id = document?.cookie?.split?.('BAIDUID=')?.[1]?.split?.(';')?.[0];
			const share_uk = locals?.share_uk?.value;
			const share_id = locals?.shareid?.value;
			const bds_token = locals?.bdstoken?.value;
			const js_token = unsafeWindow?.jsToken;
			const se_key = unsafeWindow?.currentSekey || unsafeWindow?.cache?.list?.config?.params?.sekey;

			return {
				share: {
					id: share_id,
					url: surl,
					pwd: pwd,
					uk: share_uk,
				},
				baidu: {
					id: baidu_id,
					token: bds_token
				},
				jsToken: js_token,
				sekey: se_key
			}
		},
		addPageListener() {
			$doc.on("mouseenter mouseleave click", ".pl-button.g-dropdown-button", (e) => {
				if (e.currentTarget.classList.contains("fs-only")) return;
				if (e.type === "mouseleave") {
					$(e.currentTarget).removeClass("button-open");
				} else {
					$(e.currentTarget).addClass("button-open");
					$(e.currentTarget).find(".pl-dropdown-menu").show();
				}
			});
			$doc.on("mouseleave", ".pl-button.g-dropdown-button .pl-dropdown-menu", (e) => {
				$(e.currentTarget).hide();
			});
			$doc.on("click", ".pl-button-save", async (e) => {
				e.preventDefault();
				const selections = temp.main.getSelectedList();
				if (selections.length === 0) {
					return message.error("提示：<br/>请勾选要保存到网盘的文件哦~");
				}
				message.info("提示：<br/>因网盘限制，请保存到自己网盘后再去下载哦~");
				await base.sleep(500);
				document.querySelector(".tools-share-save-hb, .bottom-save-path-wrap").click();
			});
		},
		greenerPage() {
			temp.page = temp.main.detectPage();
			base.waitForKeyElements(".wp-s-header-user__vip-center", (tag) => {
				tag.remove();
			}, true);
			base.waitForKeyElements(".wp-s-header-user__create-team-content", (tag) => {
				tag.remove();
			}, true);
			base.waitForKeyElements(".app-user-vip-center-box.vip-center-type-2", (tag) => {
				tag.remove();
			}, true);
			base.waitForKeyElements(".wp-s-header__vip-btn-tip", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".app-user-vip-center-tip", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements("#web-header-text-s-45", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".wp-s-header__vip-btn", (tag) => {
				tag.text("会员中心")
			}, true);
			base.waitForKeyElements(".KQcHyA", (tag) => {
				tag.text("会员中心")
			}, true);
			base.waitForKeyElements(".gOIbzPb", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".wp-s-header-user__create-team-title", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".web-header-ad-item", (tag) => {
				tag.fadeOut();
			});
			base.waitForKeyElements(".wp-s-header__game-entry", (tag) => {
				tag.fadeOut();
			}, true)
			base.waitForKeyElements(".btn-img-tips", (tag) => {
				tag.fadeOut();
			}, true)
			base.waitForKeyElements(".nd-operate-guidance", (tag) => {
				tag.fadeOut();
			}, true)
			base.waitForKeyElements(".module-operation-content", (tag) => {
				tag.fadeOut();
				document.querySelector(".operate-guide-close").click();
				document.querySelector(".module-canvas").click();
			}, true)
			base.waitForKeyElements(`[class*="module-"][class*="-box"]:not(.module-box), [class*="module-"][class*="-mask"]`, (tag) => {
				tag.fadeOut();
				tag.find(".close-mask").click();
			}, true)
			base.waitForKeyElements(".newIcon", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".u-badge__content.is-dot", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".wp-side-options.g-clearfix", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".wp-s-header-user__drop-channel", (tag) => {
				tag.fadeOut();
			}, true);
			// 旧版分享页-工具栏-在手机查看
			base.waitForKeyElements(`.g-button[title*="手机"]`, (tag) => {
				tag.fadeOut();
			}, true)
			base.waitForKeyElements(".yike-entrance", (tag) => {
				tag.remove();
			}, true)
			base.waitForKeyElements("div.dialog-gray:has(.dialog-close):has(.tip-body):has(~ .module-canvas)", (tag) => {
				tag.find(".dialog-close").click();
				$(".module-canvas").click();
			}, true)

			// back pc motivate 回端激励
			base.waitForKeyElements(".wp-s-header ~ div:not([class]):has(.nd-custom-btn)", (tag) => {
				if (!tag.text().includes("客户端")) return;
				tag.remove();
			}, true)
			base.waitForKeyElements(".pc-client-fullscreen-modal", (tag) => {
				tag.hide();
				tag.find(".pc-client-modal-close").click();
			}, true)
			base.waitForKeyElements(".nd-bottom-right-popover:has(.nd-custom-popover-close)", (tag) => {
				tag.hide();
				tag.find(".nd-custom-popover-close").click();
			}, true)
			base.waitForKeyElements(".wp-s-aside-nav__sub-bottom > a.wp-aside-nav__pc-client-button", (tag) => {
				tag.remove();
			}, true)
			base.waitForKeyElements(".open-pc-menu-wrap, .menu-open-pc-wrap", (tag) => {
				tag.remove();
			}, true)
			base.waitForKeyElements(`.nd-invoke-app-btn > .nd-custom-btn-wrapper:has(img.BdPc[src*="Bdpc.png"])`, (tag) => {
				tag.remove();
			}, true)
			base.waitForKeyElements(`.wp-s-aside-nav__main-item.wp-s-aside-nav__nav-tooltip:has(img[src*="wAIUtHEN+698AAAAABJRU5ErkJggg=="])`, (tag) => {
				tag.remove();
			}, true)
			base.waitForKeyElements(`.client-popover-anchor > .new-disk-call-client-img`, (tag) => {
				tag.remove();
			}, true)
			base.waitForKeyElements(`.subscribe-guide-bubble__body > .subscribe-guide-bubble__close`, (tag) => {
				tag.click();
			}, true)

			base.waitForKeyElements("a.tools__item", (tag) => {
				if (tag.attr("linked")) return;
				if (tag.attr("href")) {
					try {
						const url = new URL(tag.closest("a").attr("href"));
						url.search;
						url.hash = url.hash.replace(/\?(.*?)(#|$)/, "$2")
						tag.attr("href", url.href)
					} catch { }
				}
				tag.attr("linked", true)
			}, true);
			base.waitForKeyElements("p.wp-s-aside-nav__main-item-text", (tag) => {
				if (tag.attr("linked")) return;
				if (tag.closest("a").attr("href")) {
					try {
						const url = new URL(tag.closest("a").attr("href"));
						url.search;
						url.hash = url.hash.replace(/\?(.*?)(#|$)/, "$2")
						tag.closest("a").attr("href", url.href)
					} catch { }
				}
				if (tag.is(`:contains("插件"), :contains("相册"), :contains("笔记")`) && tag.closest("a").attr("target") !== "_blank") {
					tag.closest("a").fadeOut();
				} else {
					tag.text(tag.text().replace("百度", ""));
				}
				tag.attr("linked", true)
			}, true);
			base.waitForKeyElements(`dd[node-type="header-link"]`, (tag) => {
				tag.children().each((_, element) => {
					const tag = $(element);
					if (!tag.attr("node-type")) return;
					const type = tag.attr("node-type");
					if (
						type !== "disk-home" &&
						type !== "mbox-homepage" &&
						type !== "find-apps"
					) {
						tag.fadeOut();
					}
				});
			}, true);
			base.waitForKeyElements(".__yunguanjia", (tag) => {
				tag.html(`<div class="yunguanjia-list __yunguanjia row g-clearfix _item sel">
					<span type="radio" class="radio-box _radioInput __yunguanjiaRadio">
						<span class="device-name">添加我的电脑</span>
					</span>
					<div class="__yunguanjiaTips radio-tips" style="display:block;">
						用电脑下载并登录最新百度网盘客户端，即自动完成添加。
						<a href="//pan.baidu.com/download" target="_blank">下载百度网盘客户端</a>
						<br/>由 <a href="https://github.com/hmjz100/LinkSwift/" target="_blank">LinkSwift</a> 修复该选项
					</div>
				</div>`);
			}, true)
			// 分享页
			if (temp.page === "share") {
				base.waitForKeyElements(`iframe[src^="/buy/ad"]`, (tag) => tag.remove(), true);
				base.addStyle(`${mount}-share-greener`, "style", `
					body,#init-new.init-new,#layoutApp{background-color:#FFF!important;background:#FFF!important}
					#app > #layoutApp #bd-main:has(.bd-left){display:flex;flex:1;justify-content:center}
					#app > #layoutApp #bd-main > .bd-aside-ad{display:none!important}
					iframe[src="/buy/ad/home"]{display:none!important}
				`, `.${mount}`);
			}
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$baidu !== true) return;
			temp.page = temp.main.detectPage();
			// 一朵可爱捏
			if (temp.page === "share") base.addStyle(`${mount}-share-theme`, "style", `
				body,#init-new.init-new,#layoutApp{background-color:#DCEFFE!important;background:#DCEFFE url(https://nd-static.bdstatic.com/m-static/disk-share/widget/pageModule/init-new/image/init-bg_1708266.png) no-repeat center center!important}
				#init-new.init-new .init-new-content{display:block;background:#ffffff33;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-right: 1.5px solid #ffffff33;}
				#app > #layoutApp #bd-main:has(.bd-left){display:flex;flex:1;justify-content:center}
				#app > #layoutApp #bd-main > .bd-aside-ad{display:none!important}
				#app > #layoutApp #bd-main > .bd-left{background:#ffffffC0;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);margin:0;flex:1;padding-top:20px}
				.module-share-bottom-bar,.share-list .module-list,.module-list-view .JS-list-view-item,.share-list-header:hover,.share-multi-list-toolbar-row>.share-list-toolbar{background:transparent}
				.module-list-view .JS-list-view-item:hover, .module-list-view .hover-item,.module-list-view .JS-item-active{background:var(--pl-c-15,#ffffff15)}
			`, `body`, "prepend");
			// 非旧版主页
			if (temp.main.detectPage() !== "home") {
				base.adaptiveThemeOverride([
					["#717fff", temp.color],
					["#717FFF", temp.color],
					["#06a8ff", temp.color],
					["#06A8FF", temp.color],
					["#06a7ff", temp.color],
					["#06A7FF", temp.color],
					["#dcdfe6", temp.color],
					["#DCDFE6", temp.color],
					["#0095ff", temp.color],
					["#0095FF", temp.color],
					["#09aaff", temp.color],
					["#09AAFF", temp.color],
					["#0ca6ff", temp.color],
					["#0CA6FF", temp.color],
					["#5040ff", temp.color],
					["#5040FF", temp.color],
					["#454d5a", temp.color],
					["#454D5A", temp.color],
					["#a2abbd", temp.color],
					["#A2ABBD", temp.color],
					["#030b1a", temp.color],
					["#030B1A", temp.color],
					["#afb3bf", temp.color],
					["#AFB3BF", temp.color],
					["#ff436a", temp.color],
					["#FF436A", temp.color],
					["#03081a", temp.color],
					["#03081A", temp.color],
					["#2974b6", temp.color],
					["#2974B6", temp.color],
					["#0596e6", temp.color],
					["#0596E6", temp.color],
					["#C3EAFF", temp.color],
					["#c0d9fe", `${temp.color}50`],
					["#0098EA", `${temp.color}D0`],
					["#38b9ff", `${temp.color}D0`],
					["#38B9FF", `${temp.color}D0`],
					["#42d8ff", `${temp.color}D0`],
					["#42D8FF", `${temp.color}D0`],
					["#a48dff", `${temp.color}D0`],
					["#A48DFF", `${temp.color}D0`],
					["#6b79f2", `${temp.color}D0`],
					["#6B79F2", `${temp.color}D0`],
					["#9c86f2", `${temp.color}90`],
					["#9C86F2", `${temp.color}90`],
					["#83d3ff", `${temp.color}90`],
					["#83D3FF", `${temp.color}90`],
					["#C4D8F4", `${temp.color}90`],
					["#fafafc", `${temp.color}20`],
					["#FAFAFC", `${temp.color}20`],
					["#f5fbff", `${temp.color}20`],
					["#F5FBFF", `${temp.color}20`],
					["#b4e5ff", `${temp.color}20`],
					["#B4E5FF", `${temp.color}20`],
					["#f0faff", `${temp.color}20`],
					["#F0FAFF", `${temp.color}20`],
					["#c4d8f4", `${temp.color}20`],
					["#f1f3f8", `${temp.color}15`],
					["#F1F3F8", `${temp.color}15`],
					["#f2faff", `${temp.color}10`],
					["#F2FAFF", `${temp.color}10`],
					["#eef9fe", `${temp.color}10`],
					["#EEF9FE", `${temp.color}10`],
					["#f7f9fc", `${temp.color}10`],
					["#F7F9FC", `${temp.color}10`],
					["#f5f6fa", `${temp.color}10`],
					["#F5F6FA", `${temp.color}10`],
					["#b4e5ff", `${temp.color}10`],
					["#B4E5FF", `${temp.color}10`],
					["#e6f6ff", `${temp.color}10`],
					["#E6F6FF", `${temp.color}10`],
					["0,149,255", base.hexToRgba(temp.color)],
					["30, 175, 255", base.hexToRgba(temp.color)],
					["6, 167, 255, 0.1", base.hexToRgba(`${temp.color}1a`)],
					["6,167,255,.1", base.hexToRgba(`${temp.color}1a`)],
					["6,167,255,.23", base.hexToRgba(`${temp.color}3b`)],
					["164,141,255,.2", base.hexToRgba(`${temp.color}30`)],
					["196,182,255,.2", base.hexToRgba(`${temp.color}20`)],
					["113,127,255,.2", base.hexToRgba(`${temp.color}40`)],
					["3,8,26,.6", base.hexToRgba(`${temp.color}D0`)],
					["255,32,102,.4", base.hexToRgba(`${temp.color}66`)],
					["72,166,248,.7", base.hexToRgba(`${temp.color}66`)],
					// disk_share_v2 --share-color-brand hover active disabled
					["#258aff", `${temp.color}`],
					["#469cff", `${temp.color}90`],
					["#1c68bf", `${temp.color}D0`],
					["#a8d0ff", `${temp.color}10`],
					["#e9f3ff", `${temp.color}20`], // --share-tonal-button-bg
					// gr-doc-reader
					["#e9f6fe", `${temp.color}20`], // .gr-icon-catalog.is-open-catalog
					["#d7eefc", `${temp.color}30`], // .gr-icon-catalog.is-open-catalog
				]);
			};
			if (["home", "share"].includes(temp.main.detectPage())) base.addStyle(`${mount}-baidu`, "style", `
				#layoutMain,.DxdbeCb{border-radius:10px;border-bottom-left-radius:0;border-bottom-right-radius:0;background:#ffffffA0!important}
				.KPDwCE,
				.DxdbeCb .OFaPaO .tanwePYr,
				.xGLMIab .fufHyA:hover,
				.module-search-timeline .form-box
				{background:#ffffffA0!important}
				.KPDwCE .JDeHdxb,
				.NHcGw .AuPKyz,
				.xGLMIab .tvPMvPb,
				.xGLMIab .FcQMwt,
				.cazEfA .yfHIsP,
				.hscjZ4QL .bbxnZ0Bq .ehnyLxWZ span,
				.module-topToolBar,
				.module-timeline-view .timeline-title-curday
				{background:transparent!important;border-bottom:0}
				.MdLxwM{background :#FFF!important}
				.aside-absolute-container{position:absolute!important}
				.aside-absolute-container .QGOvsxb .remainingSpaceUi_span{background:#8af248!important;border-radius:10px 0 0 10px;border-right:#FFF 1px solid;border-bottom:#FFF 1px solid}
				.xtJbHcb .CDaavKb .KQcHyA{background:rgb(244,207,0)!important;padding:8px 15px}
				.xtJbHcb .web-header-nav-new-version-inner{background:var(--pl-c)!important;padding:8px 15px;line-height:15px;width:auto;height:auto}
				a{transition:all.2s!important}
				.verify-input input{padding-left:0!important;text-align:center!important}
				.verify-input input:focus{border:2px solid ${temp.color}!important}
				[data-theme=light] .vp-video-page-card .vp-video-page-card__video-detail{color:#030b1a}
				dt.level-1{background:#fd6d65!important}
				dt.level-2{background:#f3a723!important}
				dt.level-1 i.desc-arrow{border-bottom:10px solid #dd6966!important}
				dt.level-2 i.desc-arrow{border-bottom:10px solid #d29633!important}
				`, `.${mount}`);
			base.adaptiveThemeOverride([
				["#717fff", temp.color],
				["#717FFF", temp.color],
				["#06a8ff", temp.color],
				["#06A8FF", temp.color],
				["#06a7ff", temp.color],
				["#06A7FF", temp.color],
				["#dcdfe6", temp.color],
				["#DCDFE6", temp.color],
				["#0095ff", temp.color],
				["#0095FF", temp.color],
				["#09aaff", temp.color],
				["#09AAFF", temp.color],
				["#0ca6ff", temp.color],
				["#0CA6FF", temp.color],
				["#5040ff", temp.color],
				["#5040FF", temp.color],
				["#454d5a", temp.color],
				["#454D5A", temp.color],
				["#a2abbd", temp.color],
				["#A2ABBD", temp.color],
				["#030b1a", temp.color],
				["#030B1A", temp.color],
				["#afb3bf", temp.color],
				["#AFB3BF", temp.color],
				["#ff436a", temp.color],
				["#FF436A", temp.color],
				["#03081a", temp.color],
				["#03081A", temp.color],
				["#2974b6", temp.color],
				["#2974B6", temp.color],
				["#0596e6", temp.color],
				["#0596E6", temp.color],
				["#C3EAFF", temp.color],
				["#c0d9fe", `${temp.color}50`],
				["#0098EA", `${temp.color}D0`],
				["#38b9ff", `${temp.color}D0`],
				["#38B9FF", `${temp.color}D0`],
				["#42d8ff", `${temp.color}D0`],
				["#42D8FF", `${temp.color}D0`],
				["#a48dff", `${temp.color}D0`],
				["#A48DFF", `${temp.color}D0`],
				["#6b79f2", `${temp.color}D0`],
				["#6B79F2", `${temp.color}D0`],
				["#9c86f2", `${temp.color}90`],
				["#9C86F2", `${temp.color}90`],
				["#83d3ff", `${temp.color}90`],
				["#83D3FF", `${temp.color}90`],
				["#C4D8F4", `${temp.color}90`],
				["#fafafc", `${temp.color}20`],
				["#FAFAFC", `${temp.color}20`],
				["#f5fbff", `${temp.color}20`],
				["#F5FBFF", `${temp.color}20`],
				["#b4e5ff", `${temp.color}20`],
				["#B4E5FF", `${temp.color}20`],
				["#f0faff", `${temp.color}20`],
				["#F0FAFF", `${temp.color}20`],
				["#c4d8f4", `${temp.color}20`],
				["#f1f3f8", `${temp.color}15`],
				["#F1F3F8", `${temp.color}15`],
				["#f2faff", `${temp.color}10`],
				["#F2FAFF", `${temp.color}10`],
				["#eef9fe", `${temp.color}10`],
				["#EEF9FE", `${temp.color}10`],
				["#f7f9fc", `${temp.color}10`],
				["#F7F9FC", `${temp.color}10`],
				["#f5f6fa", `${temp.color}10`],
				["#F5F6FA", `${temp.color}10`],
				["#b4e5ff", `${temp.color}10`],
				["#B4E5FF", `${temp.color}10`],
				["#e6f6ff", `${temp.color}10`],
				["#E6F6FF", `${temp.color}10`],
				["0,149,255", base.hexToRgba(temp.color)],
				["30, 175, 255", base.hexToRgba(temp.color)],
				["6, 167, 255, 0.1", base.hexToRgba(`${temp.color}1a`)],
				["6,167,255,.1", base.hexToRgba(`${temp.color}1a`)],
				["6,167,255,.23", base.hexToRgba(`${temp.color}3b`)],
				["164,141,255,.2", base.hexToRgba(`${temp.color}30`)],
				["196,182,255,.2", base.hexToRgba(`${temp.color}20`)],
				["113,127,255,.2", base.hexToRgba(`${temp.color}40`)],
				["3,8,26,.6", base.hexToRgba(`${temp.color}D0`)],
				["255,32,102,.4", base.hexToRgba(`${temp.color}66`)],
				["72,166,248,.7", base.hexToRgba(`${temp.color}66`)],
			], "other");
		},
		addButton() {
			// 旧版主页
			base.waitForKeyElements(config.$baidu.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="g-dropdown-button pl-button">
					<div class="g-button g-button-blue color-button"><span class="g-button-right"><em class="icon icon-download" style="color:#FFF;"></em><span class="text" style="width:60px;">下载助手</span></span></div>
					<div class="menu" style="color:${temp.color};border-color:${temp.color};width:auto;z-index:41;">
						<div class="g-button-menu pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></div>
						<div class="g-button-menu pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></div>
						<div class="g-button-menu pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></div>
						<div class="g-button-menu pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></div>
						<div class="g-button-menu pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></div>
						<div class="g-button-menu pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></div>
						<div class="g-button-menu pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></div>
						<div class="g-button-menu pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></div>
						<div class="g-button-menu pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></div>
					</div>
				</div>`);
				element.prepend(base.toolbar($button));
			});
			// 新版主页
			base.waitForKeyElements(config.$baidu.mount.main, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "main") return;
				const $button = $(`<div class="wp-s-agile-tool-bar__h-group pl-button">
					<div class="wp-s-agile-tool-bar__h-action is-need-left-sep is-main color-button">
						<button class="u-button nd-file-list-toolbar-action-item u-button--primary u-button--small is-round is-has-icon pl-button color-button">
							<i class="u-icon u-icon-download"></i>
							<span>下载助手</span>
						</button>
						<ul class="dropdown-list nd-common-float-menu pl-dropdown-menu">
							<li class="sub cursor-p pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
							<li class="sub cursor-p pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
							<li class="sub cursor-p pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
							<li class="sub cursor-p pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
							<li class="sub cursor-p pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
							<li class="sub cursor-p pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
							<li class="sub cursor-p pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
							<li class="sub cursor-p pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
							<li class="sub cursor-p pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
						</ul>
					</div>
				</div>`);
				element.prepend(base.toolbar($button));
			});
			// 青春版主页
			base.waitForKeyElements(config.$baidu.mount.main, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "youth") return;
				const $button = $(`<div class="wp-s-agile-tool-bar__h-group pl-button">
					<div class="wp-s-agile-tool-bar__h-action is-need-left-sep is-main color-button">
						<button class="u-button nd-file-list-toolbar-action-item u-button--primary u-button--small is-round is-has-icon pl-button color-button" style="font-size:14px;font-weight:700">
							<i class="u-icon u-icon-more"></i>
							<span>网盘助手</span>
						</button>
						<ul class="dropdown-list nd-common-float-menu pl-dropdown-menu">
							<li class="sub cursor-p pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
							<li class="sub cursor-p pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
							<li class="sub cursor-p pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
						</ul>
					</div>
				</div>`);
				element.prepend(base.toolbar($button));
			});
			// 旧版分享
			base.waitForKeyElements(config.$baidu.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<a class="g-button tools-share-V20-btn save_btn pl-button color-button" style="padding:0;">
					<span class="g-button-right" style="padding-left:10px">
						<em class="icon icon-download" style="color:#fff;line-height:27px"></em>
						<span class="text" style="width:auto;">下载助手</span>
					</span>
					<ul class="dropdown-list nd-common-float-menu pl-dropdown-menu" style="top:37px">
						<li class="sub cursor-p pl-button-mode pl-button-save"><em class="icon noicon-zhuancun_bai" style="width:15px"></em><span>保存后下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
						<li class="sub cursor-p pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="sub cursor-p pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="sub cursor-p pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</a>`);
				element.after(base.toolbar($button));
			});
			// 新版分享
			base.waitForKeyElements(config.$baidu.mount.share_v2, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="wp-base-button wp-base-button--primary wp-base-button--middle pl-button color-button" style="width: 128px; min-width: 128px; height: 36px; padding: 0px; border-radius: 8px; font-size: 14px; font-weight: 500; line-height: 24px;">
					<span class="wp-base-button__content" aria-hidden="true" style="width: 16px; height: 16px; font-size: 16px;"><svg aria-hidden="true"><use href="#wp-icon-download" xlink:href="#wp-icon-download"></use></svg></span>
					<span class="wp-base-button__content">下载助手</span>
					<ul class="pl-dropdown-menu reverse" style="bottom:34px">
						<li class="sub cursor-p pl-button-mode pl-button-save"><svg class="pl-icon" aria-hidden="true"><use xlink:href="#wp-icon-save-disk"></use></svg><span>保存后下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
						<li class="sub cursor-p pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
						<li class="sub cursor-p pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="sub cursor-p pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="sub cursor-p pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</button>`);
				base.waitForKeyElements(".wp-base-button.wp-base-button--primary.wp-base-button--middle", (element) => {
					element[0].attributes.forEach(function (attr) {
						if (attr?.name?.startsWith?.("data-v-")) $button.attr(attr.name, "");
					});
					element.find(".wp-base-button__content")?.[0].attributes.forEach(function (attr) {
						if (attr?.name?.startsWith?.("data-v-")) $button.find(".wp-base-button__content").attr(attr.name, "");
					});
				}, true);
				element.append(base.toolbar($button));
			});
		},
		addInitButton() {
			// 旧版主页
			base.waitForKeyElements(config.$baidu.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="g-dropdown-button pl-button-init" style="opacity:0.5"><div style="color:#FFF;" class="g-button g-button-blue color-button"><span class="g-button-right"><em class="icon icon-download" style="color:#FFF;"></em><span class="text" style="width:60px;">点我点亮</span></span></div></div>`);
				$button.click(base.showInitDialog);
				element.prepend($button);
			});
			// 新版主页
			base.waitForKeyElements(config.$baidu.mount.main, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || (temp.page !== "main" && temp.page !== "youth")) return;
				const $button = $(`<div class="wp-s-agile-tool-bar__h-group pl-button-init">
					<div class="wp-s-agile-tool-bar__h-action is-need-left-sep is-main color-button">
						<button class="u-button nd-file-list-toolbar-action-item u-button--primary u-button--small is-round is-has-icon pl-button color-button" style="font-size:14px;font-weight:700">
							<i class="u-icon u-icon-download"></i>
							<span>点我点亮</span>
						</button>
					</div>
				</div>`);
				$button.click(base.showInitDialog);
				element.prepend($button);
			});
			// 旧版分享
			base.waitForKeyElements(config.$baidu.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<a class="g-button tools-share-V20-btn save_btn pl-button-init color-button" href="javascript:;">
					<span class="g-button-right">
						<em class="icon icon-download" style="color:#FFF;line-height:27px"></em>
						<span class="text" style="width:auto;">点我点亮</span>
					</span>
				</a>`)
				$button.click(base.showInitDialog);
				element.after($button);
			});
			// 新版分享
			base.waitForKeyElements(config.$baidu.mount.share_v2, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="wp-base-button wp-base-button--primary wp-base-button--middle pl-button-init color-button" style="width: 128px; min-width: 128px; height: 36px; padding: 0px; border-radius: 8px; font-size: 14px; font-weight: 500; line-height: 24px;">
					<span class="wp-base-button__content" aria-hidden="true" style="width: 16px; height: 16px; font-size: 16px;"><svg aria-hidden="true"><use href="#wp-icon-download" xlink:href="#wp-icon-download"></use></svg></span>
					<span class="wp-base-button__content">点我点亮</span>
				</button>`);
				base.waitForKeyElements(".wp-base-button.wp-base-button--primary.wp-base-button--middle", (element) => {
					element[0].attributes.forEach(function (attr) {
						if (attr?.name?.startsWith?.("data-v-")) $button.attr(attr.name, "");
					});
					element.find(".wp-base-button__content")?.[0].attributes.forEach(function (attr) {
						if (attr?.name?.startsWith?.("data-v-")) $button.find(".wp-base-button__content").attr(attr.name, "");
					});
				}, true);
				$button.click(base.showInitDialog);
				element.append($button);
			});
		},
		async getFilesUrl(items, token) {
			if (base.isType(items) !== "array") return [];
			items = items.filter(item => !item.isdir);

			const size = 50;
			let proc = 0;

			const pending = items.filter(item => {
				const idx = temp.glinks.findIndex(c => c.id == item.fs_id);
				if (idx === -1) return true;

				const cached = temp.glinks[idx];
				if (cached.expires > Date.now()) {
					Object.assign(item, cached.data);
					proc++;
					return false;
				}

				temp.glinks.splice(idx, 1); // 过期删除
				return true;
			});

			for (let i = 0; i < pending.length; i += size) {
				// 当前批次
				const batch = pending.slice(i, i + size);
				const fsids = JSON.stringify(batch.map(item => item.fs_id));

				const url = new URL(config.$baidu.api.getLink);
				url.searchParams.set("fsids", fsids);
				url.searchParams.set("access_token", token);

				const res = await base.get(url, { "User-Agent": config.$baidu.api.ua.downloadLink });

				if (!res || res.errno !== 0 || !res.list) {
					if (res.errno === 112) throw new Error("提示：<br/>页面已过期，请刷新后重试~<br/>代码：" + res.errno);
					if (res.errno === 9013) throw new Error("提示：<br/>您的账号已被限制获取直链。<br/>可尝试修改密码以解除~<br/>代码：" + res.errno);
					if (res.errno === 9019) {
						base.delValue("baidu_access_token");
						throw new Error("提示：<br/>访问令牌已过期，再获取一次吧~<br/>代码：" + res.errno);
					}
					if (res.errno || res.errmsg) {
						batch.forEach(item => item.dlink = `获取下载地址失败，${(res.errno || res.errmsg) ? "服务器说：" + (res.errno && res.errmsg ? res.errno + " - " + res.errmsg : (res.errmsg || res.errno)) + "。" : "刷新后再试试吧~"}`);
					} else {
						throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
					}
				}

				batch.forEach(_item => {
					const item = res?.list?.find?.(li => li.fs_id == _item.fs_id);
					if (item) {
						Object.assign(_item, item);
						temp.glinks.push({ id: _item.fs_id, expires: (Date.now() + 4 * 60 * 60 * 1000), data: item });
					}
				});

				proc += res.list.length;
				$doc.find(".loading-popup .swal2-html-container").html(`已获取 ${proc} / ${items.length} 个地址`);

				// 批次间休息
				if (i + size < pending.length) await base.sleep(1000);
			}
			return base.clone(items);
		},
		async getShareFilesUrl(items, sData) {
			if (base.isType(items) !== "array") return [];
			items = items.filter(item => !item.isdir);

			let proc = 0;

			const pending = items.filter(item => {
				const idx = temp.glinks.findIndex(c => c.id == item.fs_id);
				if (idx === -1) return true;

				const cached = temp.glinks[idx];
				if (cached.expires > Date.now()) {
					Object.assign(item, cached.data);
					proc++;
					return false;
				}

				temp.glinks.splice(idx, 1); // 过期删除
				return true;
			});

			for (const item of pending) {
				const url = new URL(config.$baidu.api.getShareLink);
				url.searchParams.set("sign", sData?.sign);
				url.searchParams.set("timestamp", sData?.timestamp);
				url.searchParams.set("bdstoken", sData.baidu.token);
				url.searchParams.set("logid", base.encodeBase(sData.baidu.id));
				url.searchParams.set("jsToken", sData.jsToken);

				const data = new URLSearchParams({
					"encrypt": 0,
					"product": "share",
					"uk": sData.share.uk,
					"primaryid": sData.share.id,
					"fid_list": JSON.stringify([item.fs_id])
				});
				if (sData.sekey) data.set("extra", JSON.stringify({ "sekey": sData.sekey }));

				const res = await base.post(url, data);

				if (!res || Number(res.errno) !== 0 || base.isType(res.list) == "undefined") {
					if (res.errno === -20) item.dlink = `<span>获取下载地址失败，服务器说：此文件大小超过可获取限制，需要<b>保存到网盘</b>后于网盘中下载。</span>`; // 验证码输入错误，请重试。
					if (res.errno === 112) throw new Error("提示：<br/>页面已过期，请刷新后重试~<br/>代码：" + res.errno);
					if (res.errno === 9019) {
						base.delValue("baidu_access_token");
						throw new Error("提示：<br/>访问令牌已过期，再获取一次吧~<br/>代码：" + res.errno);
					}
					if (res.errno || res.errmsg || res.show_msg) {
						item.dlink = `获取下载地址失败，${(res.errno || res.errmsg || res.show_msg) ? "服务器说：" + (res.errno && (res.errmsg || res.show_msg) ? res.errno + " - " + (res.errmsg || res.show_msg) : (res.errmsg || res.show_msg || res.errno)) + "。" : "刷新后再试试吧~"}`;
					} else {
						throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
					}
				}

				if (base.isType(res.list) === "string") item.dlink = `<span>获取下载地址失败，服务器说：此文件大小超过可获取限制，需要<b>保存到网盘</b>后于网盘中下载。</span>`;
				if (base.isType(res.list) === "array") {
					Object.assign(item, res.list[0]);
					if (item.dlink?.startsWith?.("http")) temp.glinks.push({ "id": item.fs_id, "expires": (Date.now() + 4 * 60 * 60 * 1000), "data": res.list[0] });
				};
				proc++
				$doc.find(".loading-popup .swal2-html-container").html(`已获取 ${proc} / ${items.length} 个地址`);

				// 批次间休息
				if (proc < pending.length) await base.sleep(1000);
			}
			return base.clone(items);
		},
		async getFilesList(dirs, accessToken, proc = 0) {
			let cnt = 0;
			async function get(targets) {
				let files = [];
				for (const dir of targets) {
					$doc.find(".loading-popup .loading-title").html(`文件获取中`);
					const url = `${config.$baidu.api.getFiles}&dir=${encodeURIComponent(dir.path)}&access_token=${accessToken}`;
					const res = await base.get(url, { "User-Agent": config.$baidu.api.ua.downloadLink });
					cnt++;
					if (res.list?.length && (res.errno === 0 || res.errmsg === "succ")) {
						const subFiles = res.list.filter(f => !f.isdir);
						proc += subFiles.length;
						$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} 个文件~</div><div>${dir.path}</div>`);
						files = files.concat(subFiles);
						const subDirs = res.list.filter(f => f.isdir);
						if (subDirs.length > 0) {
							files = files.concat(await get(subDirs));
						}
					}
					if (cnt >= 50) {
						$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} 个文件~</div><div>休息 3 秒...</div>`);
						await base.sleep(3000);
						cnt = 0;
					}
				}
				return files;
			};
			return await get(dirs);
		},
		selectionFields: {
			dir: v => v.isdir === 1,
			name: v => (v.server_filename || v.filename),
			size: v => v.size,
		},
		async getLink(selection) {
			let token = base.getValue("baidu_access_token") || await this.getToken().catch(e => {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[百度网盘] 获取令牌失败", { cause: e });
			});

			// 回退授权
			if (!token) {
				if (Array.isArray(selection)) {
					GM_openInTab(config.$baidu.api.getAccessToken, { active: true, insert: true, setParent: true });
					throw new Error("请在新标签页中完成百度网盘授权后重试");
				}
				message.info("提示：<br/>稍后请在新标签页中授权助手哦~");
				base.delValue("baidu_access_token");
				await base.sleep(3300);
				GM_openInTab(config.$baidu.api.getAccessToken, { active: true, insert: true, setParent: true });
				let attempts = 0;
				const interval = setInterval(() => {
					if (base.getValue("baidu_access_token")) {
						clearInterval(interval);
						token = base.getValue("baidu_access_token")
					}
					attempts++;
					if (attempts > 120) {
						clearInterval(interval);
						throw new Error("提示：<br/>时间太长，我先撤下啦~");
					}
				}, 1000);
				return;
			}

			// 获取选择的文件列表
			const selects = download.copySelection(selection) ?? await this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");

			$doc.find(".loading-popup .loading-title").html(`地址获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);

			let files = selects.filter(f => !f.isdir);
			const dirs = selects.filter(f => f.isdir);
			if (Array.isArray(selection) && dirs.length) throw new Error("请打开文件夹后再选择文件");
			if (temp.page === "home" || temp.page === "main") {
				if (dirs.length > 0) files = files.concat(await this.getFilesList(dirs, token, files.length));
				if (!files.length) throw new Error("提示：<br/>文件夹是空的哦~");

				$doc.find(".loading-popup .loading-title").html(`地址获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);

				files = await this.getFilesUrl(files, token).catch(e => {
					if (e instanceof Error) throw e;
					throw new Error(e?.message || base.toString(e) || "[百度网盘] 获取下载地址失败", { cause: e });
				});
			} else if (temp.page === "share") {
				if (files.every(item => item.isdir === 1)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
				const shareData = await this.getShareData();
				const sign = await base.get(`${config.$baidu.api.getShareSign}&surl=1${shareData.share.url}$bdstoken=${shareData.baidu.token}&logid=${base.encodeBase(shareData.baidu.id)}`);
				if (sign?.data?.sign && sign?.data?.timestamp) {
					shareData.sign = sign.data.sign;
					shareData.timestamp = sign.data.timestamp;
				}
				files = await this.getShareFilesUrl(files, shareData, token).catch(e => {
					if (e instanceof Error) throw e;
					throw new Error(e?.message || base.toString(e) || "[百度网盘] 获取分享下载地址失败", { cause: e });
				});
			} else {
				throw new Error("提示：<br/>页面错误~");
			}

			return download.finishLinks(selection, [files, {
				get: {
					...this.selectionFields,
					link: v => {
						if (!v.dlink || !v.dlink.startsWith("http")) return v.dlink;
						const url = new URL(v.dlink);
						url.searchParams.set("access_token", token);
						return url.href;
					},
				},
				headers: { "User-Agent": config.$baidu.api.ua.downloadLink },
				convert: {},
				dom: {
					tooltip: config.$baidu.dom,
					download: {
						error: (error) => {
							if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
							if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
							if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
						}
					}
				}
			}]);
		},
		async getSelectedList() {
			try {
				let list = [];
				// 3
				const fileList = unsafeWindow.document.querySelector(".file-list");
				if (fileList?.__vue__?.allFileList?.[0]) list = fileList.__vue__.allFileList.filter(item => !!item.selected);

				// 2
				const wpCore = unsafeWindow.document.querySelector(".wp-s-core-pan");
				if (wpCore?.__vue__?.selectedList?.[0]) list = wpCore.__vue__.selectedList;

				// 1
				const context = unsafeWindow.require?.("system-core:context/context.js");
				if (context?.instanceForSystem?.list?.getSelected?.()?.[0]) list = context.instanceForSystem.list.getSelected();

				// 0
				const share = this.getShareSelectedList();
				if (share?.[0]) list = share;

				return base.clone(list);
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[百度网盘] 获取已勾选文件列表失败", { cause: e });
			}
		},
		getShareSelectedList() {
			try {
				const toArray = (x) => {
					if (x && typeof x === 'object' && 'value' in x) x = x.value;
					return x ? Array.from(x) : [];
				};
				const root = unsafeWindow.document.querySelector('#app');

				// 有 ListView，多文件页
				const listView = base.findVueComponent('ListView', root);
				if (listView) {
					const { files, isSelected } = listView.props;
					return toArray(files).filter((f) => {
						try {
							return isSelected(f) || isSelected(String(f.fs_id)) || isSelected(f.fs_id);
						} catch {
							return false;
						}
					});
				}

				// 无 ListView，单文件页；先看 ShareHeader 的 context
				const shareHeader = base.findVueComponent('ShareHeader', root);
				const context = shareHeader?.props?.context;
				if (context?.pageKind === 'single') {
					const file = toArray(context.files)[0];
					if (file) return [file];
				}

				// 无 ListView，单文件页；兜底，从预览组件拿 props.file
				const previewComp = base.findVueComponent(['DocViewer', 'FileInfoPreview', 'PicturePreview', 'AudioPreview', 'VideoPreview'], root);
				if (previewComp?.props?.file) return [previewComp.props.file];

				return [];
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[百度网盘][分享] 获取已勾选文件列表失败", { cause: e });
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/disk\/home/.test(path)) return "home";
			if (/^\/disk\/main/.test(path)) return "main";
			if (/^\/youth\/pan\/main/.test(path)) return "youth";
			if (/^\/(s|share)\//.test(path)) return "share";
			return "";
		},
		async initPanLinker() {
			base.registerMenuCommand();
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				this.addButton();
			} else {
				this.addInitButton();
			}
			this.addPageListener();
		},
	};
	const $baiduAuthorize = {
		async initPanLinker() {
			base.registerMenuCommand();
			Swal.fire({
				...temp.swalDefault,
				showConfirmButton: false,
				allowOutsideClick: false,
				allowEscapeKey: false,
				allowEnterKey: false,
				html: `请稍后`,
				willOpen: () => {
					Swal.showLoading();
				},
			});
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				const url = new URL(location);
				const auth = new URL(config.$baidu.api.getAccessToken);
				const allowedClientIds = [
					auth.searchParams.get("client_id"),
					"L6g70tBRRIXLsY0Z3HwKqlRE", // pcstest_oauth
					"NqOMXF6XGhGRIGemsQ9nG0Na", // ES 文件管理器
					"fSds3K4w43rw37tOqlQmTa2kDwaczK4U", // 小度智能词典笔专业版
					"TFwtw8uwHxpdkvVqVKdIlx1XqXUnr1zG", // 印象笔记
					"9dgBV9yesuBVOXaxls7aVHbLBLqU8yyg", // WPS文档
					"l9DdBOG4RYroMscmzK5OChdaGelgd92M", // 小猴云印PC版
					"Kyr013gHQBf2immy3fQt1jZ3nZVpiGAm", // 简单打印
					"iYCeC9g08h5vuP9UqvPHKKSVrKFXGa1v", // Alist
					"omiOnr2tYnN9vSyDErcVFWpPU2mZA7YO", // OpenList
					"QHOuRXiepJBMjtk0esLhrPoNlQyYd0mF", // mcp_server
					"IlLqBbU3GjQ0t46TRwFateTprHWl39zF",  // 百度手机助手
					"iG6ghsi9r0RR0jTFCrlvTjX9",  // 百度云的小测试 https://github.com/scusjs/baiduyun/blob/43785cd7eaab6741fe2a7de7cd3391920b94c9c7/bdy/config.ini
					"YgMAXXnP0Lziw0LPVbc6E4zm",  // 我的目的地 https://github.com/ymgd/weixinopen/blob/2e1f9e3d32616c3623547a8f25d330598337ba04/wechat-weapp-union/zndg/app.js#L64
				];
				if (
					/openapi.baidu.com\/oauth\/2.0\/authorize/.test(location.href) &&
					url.searchParams.get("response_type").includes("token") &&
					url.searchParams.get("scope").includes("netdisk") &&
					allowedClientIds.includes(url.searchParams.get("client_id"))
				) {
					const dialog = await Swal.fire({
						...temp.swalDefault,
						icon: "info",
						title: `提示`,
						html: `<p>(◍•ᴗ•◍) 你好呀，为了获取百度网盘文件的下载直链<br/>“下载助手” 需要你的授权，以获取网盘文件的访问令牌</p><br/>
						<p>由于在百度 OAuth 页面使用了其他应用的 Client ID<br/>所以显示的应用名称可能会有所不同，敬请理解</p><br/>
						<p>获取到的令牌仅用于调用百度网盘 API 生成直链<br/>不会用于其他用途，请放心授权</p>`,
						showConfirmButton: true,
						showDenyButton: true,
						allowOutsideClick: false,
						allowEscapeKey: false,
						allowEnterKey: false,
						confirmButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"/></svg> 授权`,
						denyButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg> 再想想`,
						position: "center"
					});
					if (dialog.isConfirmed) {
						base.waitForKeyElements("button#auth-allow", (element) => {
							element[0].click();
						}, true)
						return;
					}
					if (dialog.isDenied) {
						return await Swal.fire({
							...temp.swalDefault,
							icon: "question",
							title: `好吧(*￣3￣)╭`,
							html: "那就再想一想<br/>想好了就按下 “授权” 按钮吧~",
							timer: 180000,
							toast: true,
							timerProgressBar: true,
							showConfirmButton: false,
							showDenyButton: false,
							position: "bottom-end",
						});
					}
				} else if (/openapi.baidu.com\/oauth\/2.0\/login_success/.test(location.href)) {
					const int = setInterval(async () => {
						if (location.href.includes("access_token") && (location.href.includes("basic+netdisk") || location.href.includes("basic,netdisk"))) {
							clearInterval(int)
							const token = location.href.match(/access_token=(.*?)&/)[1];
							base.setValue("baidu_access_token", token);
							await Swal.fire({
								...temp.swalDefault,
								icon: "success",
								title: `成功啦`,
								html: `<p>(◍•ᴗ•◍) 您已<b>成功授权/授权过</b>脚本获取网盘访问令牌~</p><p>获取到的令牌<b>仅用于调用百度网盘 API 生成直链</b><br/>不会用于其他用途</p><p>等待 <span id="second">/</span> 秒之后将关闭此页面</p>`,
								timer: 5000,
								timerProgressBar: true,
								showConfirmButton: true,
								showDenyButton: false,
								allowOutsideClick: false,
								allowEscapeKey: false,
								allowEnterKey: false,
								confirmButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg> 关闭`,
								willOpen: () => {
									const secondSpan = document.getElementById("second");
									const interval = setInterval(() => {
										if (Swal.isVisible()) {
											const timeLeft = Swal.getTimerLeft();
											if (timeLeft !== null && timeLeft > 0) {
												secondSpan.textContent = (timeLeft / 1000).toFixed(2);
											}
										} else {
											clearInterval(interval);
										}
									}, 10);
								},
								didOpen(toast) {
									toast.addEventListener("mouseenter", () => {
										Swal.stopTimer();
									});
									toast.addEventListener("mouseleave", () => {
										Swal.resumeTimer();
									});
								},
								willClose: () => window.close()
							});
							return window.close();
						} else {
							clearInterval(int)
							Swal.close()
						}
					}, 1)
				} else {
					Swal.close()
				}
			} else {
				Swal.close()
			}
		}
	}

	/**
	 * 阿里云盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $aliyun = {
		addPageListener() {
			$doc.on("click", ".pl-button-save", async (e) => {
				e.preventDefault();
				const reactDomGrid = document.querySelector(config.$aliyun.mount.grid);
				if (reactDomGrid) {
					const dialog = await Swal.fire({
						...temp.swalDefault,
						title: "提示",
						html: `<div style="display:flex;align-items:center;justify-content:center;">请先切换到&nbsp;&nbsp;<svg class="icon" class="icon--D3kMk " viewBox="0 0 1024 1024" width="20" height="20" fill="currentColor"><use xlink:href="#PDSDrag"></use></svg>&nbsp;<b>列表视图</b>&nbsp;&nbsp;后再获取下载地址哦</div>`,
						icon: "info",
						showCloseButton: true,
						showDenyButton: true,
						confirmButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"/></svg> 切换`,
						denyButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg> 不要`,
					});
					if (dialog.isConfirmed) {
						document.querySelector(config.$aliyun.mount.switch).click();
						return message.success("提示：<br/>切换为列表视图成功<br/>请再获取一次下载地址吧~");
					}
					return false;
				}
				const selections = temp.main.getSelectedList();
				if (selections.length === 0) {
					throw new Error("提示：<br/>请勾选要保存到网盘的文件哦~");
				}
				message.info("提示：<br/>因网盘限制，请保存到自己网盘后再去下载哦~");
				await base.sleep(500);
				document.querySelector(`[class*="btn-save--"]`).click();
			});
		},
		greenerPage() {
			base.waitForKeyElements(`[class*="share-list-banner"]`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(`[class*="to-app"]`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(`[class*="btn-mobile-save"]`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(`[class*="SplashScreenImg--close"]`, (tag) => {
				tag[0].click();
			}, true);
			base.waitForKeyElements(`[class*="container"]`, (tag) => {
				tag.find(`[class^="icon-close"]`).click();
			}, true);
			base.waitForKeyElements(`[class*="popup_main_close"]`, (tag) => {
				tag[0].click();
			}, true);
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$aliyun !== true) return;
			base.adaptiveThemeOverride([
				["#3763ff", temp.color],
				["#8664ff", `${temp.color}D0`],
				["99, 125, 255", base.hexToRgba(temp.color)],
				["132, 133, 141", base.hexToRgba(temp.color)],
				["112, 136, 255", base.hexToRgba(temp.color)],
				["97, 122, 250", base.hexToRgba(temp.color)],
				["68, 109, 255", base.hexToRgba(temp.color)],
				["82, 110, 250", base.hexToRgba(`${temp.color}20`)],
				["122, 144, 255", base.hexToRgba(`${temp.color}D0`)],
				["138, 157, 255", base.hexToRgba(`${temp.color}D0`)],
			]);
		},
		svg: `<svg class="ali-btn-icon" style="margin-right:3px;" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path d="M853.333 938.667H170.667a85.333 85.333 0 0 1-85.334-85.334v-384A85.333 85.333 0 0 1 170.667 384H288a32 32 0 0 1 0 64H170.667a21.333 21.333 0 0 0-21.334 21.333v384a21.333 21.333 0 0 0 21.334 21.334h682.666a21.333 21.333 0 0 0 21.334-21.334v-384A21.333 21.333 0 0 0 853.333 448H736a32 32 0 0 1 0-64h117.333a85.333 85.333 0 0 1 85.334 85.333v384a85.333 85.333 0 0 1-85.334 85.334z" fill="#FFF"></path><path d="M715.03 543.552a32.81 32.81 0 0 0-46.251 0L554.005 657.813v-540.48a32 32 0 0 0-64 0v539.734L375.893 543.488a32.79 32.79 0 0 0-46.229 0 32.427 32.427 0 0 0 0 46.037l169.557 168.811a32.81 32.81 0 0 0 46.251 0l169.557-168.81a32.47 32.47 0 0 0 0-45.974z" fill="#FFF"></path></svg>`,
		addButton() {
			base.waitForKeyElements(config.$aliyun.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="ali-button pl-button">
					<span data-role="icon" data-render-as="svg" class="icon" style="display:flex;align-items:center">${temp.main.svg}下载助手</span>
					<ul class="pl-dropdown-menu" style="top:30px; right:0;">
						<li class="pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
						<li class="pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
						<li class="pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
						<li class="pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
						<li class="pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
						<li class="pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</div>`);
				element.append(base.toolbar($button));
			});
			base.waitForKeyElements(config.$aliyun.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<div class="ali-button pl-button">
					<span data-role="icon" data-render-as="svg" class="icon" style="display:flex;align-items:center">${temp.main.svg}下载助手</span>
					<ul class="pl-dropdown-menu" style="top:30px; right:16px;">
						<li class="pl-button-mode pl-button-save"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-drive"/></svg><span>保存后下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</div>`);
				$button.css({ "margin-right": "10px", "height": "36px", "width": "auto", "padding": "1px 30px" });
				element.prepend(base.toolbar($button));
			});
		},
		addInitButton() {
			const $button = $(`<div class="ali-button pl-button-init"><span data-role="icon" data-render-as="svg" class="icon" style="display:flex;align-items:center">${temp.main.svg}点我点亮</span></div>`);
			$button.click(base.showInitDialog);
			base.waitForKeyElements(config.$aliyun.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				$button.css({ "width": "auto" });
				element.append($button);
			});
			base.waitForKeyElements(config.$aliyun.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				$button.css({ "margin-right": "10px", "height": "36px", "padding": "1px 30px", "width": "auto" });
				element.prepend($button);
			});
		},
		selectionFields: {
			dir: v => v.type === "folder",
			name: v => v.name,
			size: v => v.size,
		},
		async getLink(selection) {
			const reactDomGrid = document.querySelector(config.$aliyun.mount.grid);
			if (!Array.isArray(selection) && reactDomGrid) {
				const dialog = await Swal.fire({
					...temp.swalDefault,
					title: "提示",
					html: `<div style="display:flex;align-items:center;justify-content:center;">请先切换到&nbsp;&nbsp;<svg class="icon" class="icon--D3kMk " viewBox="0 0 1024 1024" width="20" height="20" fill="currentColor"><use xlink:href="#PDSDrag"></use></svg>&nbsp;<b>列表视图</b>&nbsp;&nbsp;后再获取下载地址哦</div>`,
					icon: "info",
					showCloseButton: true,
					showDenyButton: true,
					confirmButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-check"/></svg> 切换`,
					denyButtonText: `<svg class="pl-icon"><use xlink:href="#pl-icon-fa-x-mark"/></svg> 不要`,
				});
				if (dialog.isConfirmed) {
					document.querySelector(config.$aliyun.mount.switch).click();
					return message.success("提示：<br/>切换为列表视图成功<br/>请再获取一次下载地址吧~");
				}
				return false;
			}

			// 获取选择的文件列表
			let selects = download.copySelection(selection) ?? this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => item.type !== "file")) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");

			$doc.find(".loading-popup .loading-title").html(`地址获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);

			if (temp.page === "home") {
				selects = selects.filter(item => item.type === "file");
				const token = base.getStorage("token");
				if (!token || !token.token_type || !token.access_token) {
					if (Array.isArray(selection)) throw new Error("请先登录阿里云盘");
					return message.error("提示：<br/>请先登录网盘~");
				}
				selects = await this.getFilesUrl(selects, `${token.token_type} ${token.access_token}`).catch(e => {
					if (e instanceof Error) throw e;
					throw new Error(e?.message || base.toString(e) || "[阿里云盘] 获取下载地址失败", { cause: e });
				});
			} else {
				throw new Error("提示：<br/>页面错误~");
			}

			return download.finishLinks(selection, [selects, {
				get: {
					...this.selectionFields,
					link: v => (v.downloadUrl || v.url),
				},
				headers: {},
				convert: {},
				dom: {
					tooltip: config.$aliyun.dom,
					download: {
						error: (error) => {
							if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
							if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
							if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
						}
					}
				}
			}]);
		},
		async getFilesUrl(items, token) {
			if (base.isType(items) !== "array") return [];
			items = items.filter(item => item.type === "file");

			const size = 3;
			let proc = 0;

			const pending = items.filter(item => {
				const idx = temp.glinks.findIndex(c => c.id == item.fileId);
				if (idx === -1) return true;

				const cached = temp.glinks[idx];
				if (cached.expires > Date.now()) {
					Object.assign(item, cached.data);
					proc++;
					return false;
				}

				temp.glinks.splice(idx, 1); // 过期删除
				return true;
			});

			for (let i = 0; i < pending.length; i += size) {
				// 当前批次
				const batch = pending.slice(i, i + size);

				await Promise.all(batch.map(async (item) => {
					const res = await base.post(config.$aliyun.api.getLink, { drive_id: item.driveId, file_id: item.fileId }, { "Authorization": token, "X-Canary": "client=windows,app=adrive,version=v6.0.0" });

					if (!res || !res.url || res.code) {
						if (res.code == "AccessTokenInvalid") throw new Error("提示：<br/>访问令牌过期了，请刷新后重试~<br/>代码：" + res.code);
						if (res.code) {
							batch.forEach(item => item.dlink = `获取下载地址失败，服务器说：${res.code}，刷新后再试试吧~`);
						} else {
							throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
						}
					};

					batch.forEach(_item => {
						Object.assign(_item, res);
						temp.glinks.push({ id: _item.file_id, expires: (Date.now() + 5 * 60 * 1000), data: res });
					});

					proc++;
					$doc.find(".loading-popup .swal2-html-container").html(`已获取 ${proc} / ${pending.length} 个地址`);
				}));

				// 批次间休息
				if (i + size < pending.length) await base.sleep(1000);
			}

			return base.clone(items);
		},
		getSelectedList() {
			try {
				const list = [];
				const reactDom = document.querySelector(config.$aliyun.mount.list);
				const reactObj = base.findReact(reactDom, 1);
				const props = reactObj.pendingProps;
				if (props) {
					const fileList = props.dataSource;
					const selectedKeys = props.selectedKeys.split(",");
					fileList.forEach(val => {
						if (selectedKeys.includes(val.fileId)) {
							list.push(val);
						}
					});
				}
				return base.clone(list);
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[阿里云盘] 获取已勾选文件列表失败", { cause: e });
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/(drive)/.test(path)) return "home";
			if (/^\/(s|share)\//.test(path)) return "share";
			return "";
		},
		async initPanLinker() {
			base.registerMenuCommand();
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				this.addButton();
			} else {
				this.addInitButton();
			}
			this.addPageListener();
		},
	};

	/**
	 * 中国移动云盘 / 和彩云
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $mcloud = {
		addPageListener() {
			$doc.on("click", ".pl-button-save", async (e) => {
				e.preventDefault();
				const selections = temp.main.getSelectedList();
				if (selections.length === 0) return message.error("提示：<br/>请先勾选要下载的文件哦~");
				if (selections.every(item => !item.contentID && !item.contentName)) return message.error("提示：<br/>请打开文件夹后再勾选文件~");
				message.info("提示：<br/>因网盘限制，只能够通过页面直接下载哦~");
				await base.sleep(500);
				document.querySelector(".btn-top.btn-top_dl").click();
			});
		},
		greenerPage() {
			base.waitForKeyElements(".adv_swiper_menu", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".client-bubble", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".avs-box", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".top-adv-swiper", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".client_download_icon", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".document_top_memberCenter", (tag) => {
				$(tag[0]).click(() => {
					Swal.fire({
						...temp.swalDefault,
						html: `<iframe style="height:700px; width:440px; border:0;" src="https://vip.yun.139.com/vip/"></iframe>`,
						didOpen(toast) {
							const iframe = toast.querySelector('iframe');
							const updateHeight = () => {
								iframe.style.height = (window.innerHeight - 100) + 'px';
							};
							updateHeight();
							window.addEventListener('resize', updateHeight);
							toast._resizeHandler = updateHeight;
						},
						willClose(toast) {
							// 清理事件监听器
							window.removeEventListener('resize', toast._resizeHandler);
						},
						allowOutsideClick: false,
						showCloseButton: true,
						showConfirmButton: false,
					});
				});
			}, true);
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$mcloud !== true) return;
			base.adaptiveThemeOverride([
				["#3181f9", temp.color],
				["#5a9afa", temp.color],
				["#98c0fc", `${temp.color}D0`],
				["#2d76e5", `${temp.color}D0`],
				["49,129,249,.08", base.hexToRgba(`${temp.color}20`)],
			]);
		},
		addButton() {
			base.waitForKeyElements(config.$mcloud.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="pl-button mcloud-button btn-top">
					<span class="mcloud-btn">下载助手</span>
					<ul class="pl-dropdown-menu" style="top:36px; left:0; letter-spacing:normal;">
						<li class="pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
						<li class="pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
						<li class="pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
						<li class="pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
						<li class="pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
						<li class="pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</div>`);
				element.prepend(base.toolbar($button));
			});
			base.waitForKeyElements(config.$mcloud.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<div class="pl-button mcloud-share-button">
					<span class="mcloud-btn">下载助手</span>
					<ul class="pl-dropdown-menu" style="top:36px; left:0; letter-spacing:normal;">
						<li class="pl-button-mode pl-button-save"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>直接下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</div>`);
				element.prepend(base.toolbar($button));
			});
		},
		addInitButton() {
			const $button = $(`<div class="pl-button-init"><span class="mcloud-btn">点我点亮</span></div>`);
			$button.click(base.showInitDialog);
			base.waitForKeyElements(config.$mcloud.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				$button.addClass("mcloud-button");
				element.prepend($button);
			});
			base.waitForKeyElements(config.$mcloud.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				$button.addClass("mcloud-share-button").css({ "cursor": "pointer" });
				element.prepend($button);
			});
		},
		getRandomString(len) {
			len = len || 16;
			const $chars = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678";
			const maxPos = $chars.length;
			let pwd;
			for (let i = 0; i < len; i++) {
				pwd += $chars.charAt(Math.floor(Math.random() * maxPos));
			}
			return pwd;
		},
		utob(str) {
			const u = String.fromCharCode;
			return str.replace(/[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g, (t) => {
				if (t.length < 2) {
					const e = t.charCodeAt(0);
					return e < 128 ? t : e < 2048 ? u(192 | e >>> 6) + u(128 | 63 & e) : u(224 | e >>> 12 & 15) + u(128 | e >>> 6 & 63) + u(128 | 63 & e);
				}
				const e = 65536 + 1024 * (t.charCodeAt(0) - 55296) + (t.charCodeAt(1) - 56320);
				return u(240 | e >>> 18 & 7) + u(128 | e >>> 12 & 63) + u(128 | e >>> 6 & 63) + u(128 | 63 & e);
			});
		},
		getSign(e, t, a, n) {
			let i;
			if (t) {
				const s = Object.assign({}, t);
				i = JSON.stringify(s),
					i = i.replace(/\s*/g, ""),
					i = encodeURIComponent(i);
				const c = i.split(""),
					u = c.sort();
				i = u.join("");
			}
			const A = md5(base.encodeBase(this.utob(i)));
			const l = md5(a + ":" + n);
			return md5(A + l).toUpperCase();
		},
		async getFileUrl(item, index) {
			if (item.downloadUrl) return {
				index,
				downloadUrl: item.downloadUrl
			};
			if (this.detectPage() === "home") {
				const body = {
					fileId: item.contentID
				}
				const time = new Date(+new Date() + 8 * 3600 * 1000).toJSON().substr(0, 19).replace("T", " ");
				const key = this.getRandomString(16);
				const sign = this.getSign(undefined, body, time, key);
				const getCookie = (name) => {
					const cname = name + "=";
					const ca = document.cookie.split(";");
					for (let i = 0; i < ca.length; i++) {
						const c = ca[i].trim();
						if (c.indexOf(cname) == 0) return c.substring(cname.length, c.length);
					}
					return "";
				}
				const res = await base.post(config.$mcloud.api.getLink, body, {
					"Authorization": getCookie("authorization"),
					"Caller": "web",
					"Content-Type": "application/json;charset=UTF-8",
					"CMS-DEVICE": "default",
					"Mcloud-Channel": "1000101",
					"Mcloud-Client": "10701",
					"Mcloud-Sign": time + "," + key + "," + sign,
					"Mcloud-Version": "7.14.2",
					"X-DeviceInfo": "||9|7.17.0|edge||||windows 10||zh-CN|||",
					"X-Huawei-ChannelSrc": "10000034",
					"X-Inner-Ntwk": "2",
					"X-M4C-Caller": "PC",
					"X-M4C-Src": "10002",
					"X-SvcType": "1",
					"X-Yun-Api-Version": "v1",
					"X-Yun-App-Channel": "10000034",
					"X-Yun-Channel-Source": "10000034",
					"X-Yun-Client-Info": "||9|7.17.0|edge||||windows 10||zh-CN|||||",
					"X-Yun-Module-Type": "100",
					"X-Yun-Svc-Type": "1",
					"X-Yun-Url-Type": "3"
				});
				if (res.success) {
					return { index, downloadUrl: res.data.url };
				} else {
					return { index, downloadUrl: "获取下载地址失败，服务器未返回有效数据，刷新后再试试吧~" };
				}
			}
			if (this.detectPage() === "share") {
				const vueDom = document.querySelector(".main_file_list").__vue__;
				const res = await base.post(config.$mcloud.api.getShareLink, `linkId=${vueDom.linkID}&contentIds=${item.path}&catalogIds=`, { "Content-Type": "application/x-www-form-urlencoded" });
				if (res.code == 0) {
					return { index, downloadUrl: res.data.redrUrl };
				} else {
					return { index, downloadUrl: "获取下载地址失败，服务器未返回有效数据，刷新后再试试吧~" };
				}
			}
		},
		selectionFields: {
			dir: v => (v.dirEtag || v.caName),
			name: v => (v.contentName || v.coName),
			size: v => (v.contentSize || v.coSize),
		},
		async getLink(selection) {
			let selects = download.copySelection(selection) ?? this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => !item.contentID && !item.contentName)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			if (temp.page === "home") {
				selects = selects.filter(item => item.contentID && item.contentName && item.contentSuffix);
				const batchSize = 15;
				let proc = 0;
				$doc.find(".loading-popup .loading-title").html(`地址获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);
				for (let i = 0; i < selects.length; i += batchSize) {
					const batch = selects.slice(i, i + batchSize);
					const queue = [];
					batch.forEach((item, localIndex) => {
						const globalIndex = i + localIndex;
						queue.push(this.getFileUrl(item, globalIndex)
							.then(val => {
								proc++;
								$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
								return val;
							}));
					});
					const res = await Promise.all(queue).catch(e => {
						if (e instanceof Error) throw e;
						throw new Error(e?.message || base.toString(e) || "[中国移动云盘] 获取下载地址失败", { cause: e });
					});
					res.forEach(val => (selects[val.index].downloadUrl = val.downloadUrl));
					if (!Array.isArray(selection) || i + batchSize < selects.length) await base.sleep(1000);
				}
			} else {
				throw new Error("提示：<br/>页面错误~");
			}
			return download.finishLinks(selection, [selects, {
				get: {
					...this.selectionFields,
					link: v => v.downloadUrl,
				},
				headers: {},
				convert: {},
				dom: {
					tooltip: config.$mcloud.dom,
					download: {
						error: (error) => {
							if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
							if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
							if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
						}
					}
				}
			}]);
		},
		getSelectedList() {
			try {
				const selects1 = document.querySelector(".main_file_list")?.__vue__?.selectList?.map?.(val => val.item);
				if (selects1?.length) return selects1;

				const vueDom = document.querySelector(".home-page")?.__vue__;
				const fileList = vueDom._computedWatchers.fileList.value;
				const dirList = vueDom._computedWatchers.dirList.value;
				const selectedFileIndex = vueDom.selectedFile;
				const selectedDirIndex = vueDom.selectedDir;
				const selectFileList = fileList.filter((v, i) => {
					return selectedFileIndex.includes(i);
				});
				const selectDirList = dirList.filter((v, i) => {
					return selectedDirIndex.includes(i);
				});
				return [...selectFileList, ...selectDirList];
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[中国移动云盘] 获取已勾选文件列表失败", { cause: e });
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/w/.test(path)) return "home";
			if (/^\/link|shareweb/.test(path)) return "share";
			return "";
		},
		async initPanLinker() {
			base.registerMenuCommand();
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				this.addButton();
			} else {
				this.addInitButton();
			}
			this.addPageListener();
		},
	};

	/**
	 * 天翼云盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $tcloud = {
		greenerPage() {
			base.waitForKeyElements(".advertising-mask", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements("a.client-download.nav-block", (tag) => {
				tag.fadeOut();
			}, true);
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$tcloud !== true) return;
			base.adaptiveThemeOverride([
				["#2b89ea", temp.color],
				["#1874d3", `${temp.color}F0`],
				["#1890ff", temp.color],
				["#388fc9", temp.color],
				["#0087ff", temp.color],
				["#255697", temp.color],
				["#3ea6ff", `${temp.color}80`],
				["#1d52f2", temp.color],
				["#3699ff", `${temp.color}D0`],
				["#f4f9fe", `${temp.color}10`],
				["#eaf5ff", `${temp.color}20`],
			], "other");
		},
		addButton() {
			const $button = $(`<div class="pl-button tcloud-button">
				下载助手&nbsp;
				<i aria-label="icon:caret-down" class="anticon anticon-caret-down">
					<svg viewBox="0 0 1024 1024" data-icon="caret-down" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false">
						<path d="M840.4 300H183.6c-19.7 0-30.7 20.8-18.5 35l328.4 380.8c9.4 10.9 27.5 10.9 37 0L858.9 335c12.2-14.2 1.2-35-18.5-35z"></path>
					</svg>
				</i>
				<ul class="pl-dropdown-menu">
					<li class="pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
					<li class="pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
					<li class="pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
					<li class="pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
					<li class="pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
					<li class="pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
					<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
					<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
					<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
				</ul>
			</div>`);
			$button.find(".pl-dropdown-menu").css({ "position": "absolute", "left": "-1px" });
			base.waitForKeyElements(config.$tcloud.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				$button.find(".pl-dropdown-menu").css({ "top": "28px" });
				element.prepend(base.toolbar($button));
			});
			base.waitForKeyElements(config.$tcloud.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				$button.css({ "height": "28px", "border-radius": "15px" });
				$button.find(".pl-dropdown-menu").css({ "top": "25px" });
				element.prepend(base.toolbar($button));
			});
		},
		addInitButton() {
			const $button = $(`<div class="tcloud-button pl-button-init">点我点亮</div>`);
			$button.click(base.showInitDialog);
			base.waitForKeyElements(config.$tcloud.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				element.prepend($button);
			});
			base.waitForKeyElements(config.$tcloud.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				$button.css({ "height": "28px", "border-radius": "15px" });
				element.prepend($button);
			});
		},
		async getToken() {
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取状态~</div>`);
			const res = await base.getFinal(config.$tcloud.api.getAccessToken, undefined, true);
			const accessToken = res.match(/accessToken=(\w+)/)?.[1];
			if (accessToken) {
				base.setStorage("accessToken", accessToken);
				$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>获取成功，令牌已缓存~</div>`);
				return accessToken;
			}
			return undefined;
		},
		async getFileUrl(item, index, token) {
			if (item.downloadUrl) {
				return {
					index,
					downloadUrl: item.downloadUrl
				}
			};
			const time = Date.now();
			let url = `${config.$tcloud.api.getLink}?fileId=${item.fileId}`;
			let _sign = `AccessToken=${token}&Timestamp=${time}`;
			if (item.shareId) {
				url += `&dt=1&shareId=${item.shareId}`;
				_sign += `&dt=1`;
			}
			_sign += `&fileId=${item.fileId}`;
			if (item.shareId) {
				_sign += `&shareId=${item.shareId}`;
			}
			const res = await base.get(url, { "Accept": "application/json;charset=UTF-8", "Sign-Type": 1, "Accesstoken": token, "Timestamp": time, "Signature": md5(_sign).toString() });
			if (res.res_code == 0) {
				return { index, downloadUrl: res.fileDownloadUrl };
			} else if (res.errorcode == "InvalidSessionKey") {
				return { index, downloadUrl: "提示：<br/>请先登录网盘~" };
			} else if (res.res_code == "ShareNotFoundFlatDir") {
				return { index, downloadUrl: "提示：<br/>请[转存]文件，之后再👉前往[我的网盘]中下载哦~" };
			} else {
				return { index, downloadUrl: "获取下载地址失败，刷新后再试试吧~" + (res.res_code ? res.res_code : "") };
			}
		},
		selectionFields: {
			dir: v => v.isFolder,
			name: v => v.fileName,
			size: v => v.size,
		},
		async getLink(selection) {
			let selects = download.copySelection(selection) ?? this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => item.isFolder)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			selects = selects.filter(item => !item.isFolder)
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取状态~</div>`);
			const token = base.getStorage("accessToken") || await this.getToken().catch(e => {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[天翼云盘] 获取令牌失败", { cause: e });
			});
			if (!token) {
				throw new Error("提示：<br/>请先登录网盘~");
			}
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>获取缓存成功~</div>`);
			const batchSize = 15;
			let proc = 0;
			$doc.find(".loading-popup .loading-title").html(`地址获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);
			for (let i = 0; i < selects.length; i += batchSize) {
				const batch = selects.slice(i, i + batchSize);
				const queue = [];
				batch.forEach((item, localIndex) => {
					const globalIndex = i + localIndex;
					queue.push(this.getFileUrl(item, globalIndex, token)
						.then(val => {
							proc++;
							$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
							return val;
						}));
				});
				const res = await Promise.all(queue).catch(e => {
					if (e instanceof Error) throw e;
					throw new Error(e?.message || base.toString(e) || "[天翼云盘] 获取下载地址失败", { cause: e });
				});
				res.forEach(val => {
					selects[val.index].downloadUrl = val.downloadUrl;
				});
				if (!Array.isArray(selection) || i + batchSize < selects.length) await base.sleep(1000);
			}
			return download.finishLinks(selection, [selects, {
				get: {
					...this.selectionFields,
					link: v => v.downloadUrl,
				},
				headers: {},
				convert: {},
				dom: {
					tooltip: config.$mcloud.dom,
					download: {
						error: (error) => {
							if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
							if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
							if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
						}
					}
				}
			}]);
		},
		getSelectedList() {
			try {
				const selects1 = document.querySelector(".c-file-list")?.__vue__?.selectedList;
				if (selects1?.length) return selects1;
				const selects2 = document.querySelector(".info-detail")?.__vue__?.fileDetail;
				if (selects2) return [selects2];
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[天翼云盘] 获取已勾选文件列表失败", { cause: e });
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/web\/main/.test(path)) return "home";
			if (/^\/web\/share/.test(path)) return "share";
			return "";
		},
		async initPanLinker() {
			base.registerMenuCommand();
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				this.addButton();
			} else {
				this.addInitButton();
			}
			this.getToken();
		},
	};

	/**
	 * 迅雷云盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $xunlei = {
		addPageListener() {
			$doc.on("click", ".pl-button-save", async (e) => {
				e.preventDefault();
				const selections = temp.main.getSelectedList();
				if (selections.length === 0) {
					return message.error("提示：<br/>请勾选要保存到网盘的文件哦~");
				}
				message.info("提示：<br/>因网盘限制，请保存到自己网盘后再去下载哦~");
				await base.sleep(500);
				document.querySelector(".saveToCloud").click();
			});
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$xunlei !== true) return;
			base.adaptiveThemeOverride([
				["#3f85ff", temp.color],
				["63,133,255,.1", base.hexToRgba(`${temp.color}20`)],
				["#2670ea", `${temp.color}D0`],
				["#619bff", `${temp.color}D0`],
				["#ecf3ff", `${temp.color}10`],
				["#f6faff", `${temp.color}10`],
				["#1a2845", `${temp.color}20`],
				["#0f2035", `${temp.color}20`],
				["#308bfd", `${temp.color}20`],
				["#eee", `${temp.color}20`],
			], "other");
			base.addStyle(`${mount}-xunlei`, "style", `.web-header{background:linear-gradient(0deg,${temp.color}D0,${temp.color})}`);
		},
		addButton() {
			base.waitForKeyElements(config.$xunlei.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="xunlei-button pl-button"><i class="xlpfont xlp-download"></i><span style="font-size:13px;margin-left:6px;">下载助手</span>
					<ul class="pl-dropdown-menu" style="top:34px;">
						<li class="pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
						<li class="pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
						<li class="pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
						<li class="pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
						<li class="pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
						<li class="pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</div>`);
				element.prepend(base.toolbar($button));
			});
			base.waitForKeyElements(config.$xunlei.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="td-button active color-button pl-button" style="border-radius:8px">
					<i class="xlpfont xlp-download"></i><span class="text">下载助手</span>
					<ul class="pl-dropdown-menu reverse" style="bottom:35px;">
						<li class="pl-button-mode pl-button-save"><i class="xlpfont xlp-file-upload" style="width:15px;height:15px;font-size:15px"></i><span>转存后下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</button>`);
				element.append(base.toolbar($button));
			});
		},
		addInitButton() {
			base.waitForKeyElements(config.$xunlei.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="xunlei-button pl-button-init"><i class="xlpfont xlp-download"></i><span style="font-size:13px;margin-left:6px;">点我点亮</span></div>`);
				$button.click(base.showInitDialog);
				element.prepend($button);
			});
			base.waitForKeyElements(config.$xunlei.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="td-button active color-button pl-button-init" style="border-radius:8px"><i class="xlpfont xlp-download"></i><span class="text">点我点亮</span></button>`);
				$button.click(base.showInitDialog);
				element.append($button);
			});
		},
		_getCaptchaSign(clientId, version, host, deviceId, timestamp) {
			// 基础参数
			let currentHash = `${clientId}${version}${host}${deviceId}${timestamp}`;
			// 12 层哈希的盐值
			const salts = [
				"o6b11ImBwJA1KSNMTALjL0xMkMjTP",
				"oVHCQaox9N6+R91GY63sbxci9K9ymFl",
				"XReS2zbwYB/+vUnYDwZ",
				"O56ssQHYiK5enUTKaV",
				"sGKNxaX7aUzpjJ2n+/2f1I0",
				"1oyQWde2s4zvz",
				"ziq13Yyc6HUXr3477c20PJfwBjg7ux",
				"xKMXTJmlEqamEpkWfp6WeP1qZezdCA",
				"rUA",
				"XVIzRTbY7MGdUXn0+qLjw",
				"aGrpbD3EUDGo0wmvaKPDGxVRaNVN6",
				"ieQk/"
			];
			// 循环进行 12 层哈希计算
			for (let i = 0; i < salts.length; i++) {
				currentHash = md5(currentHash + salts[i]);
			}
			// 最终返回验证值
			return `1.${currentHash}`;
		},
		async getToken(force = false, title = true) {
			if (!this.getToken.lock) this.getToken.lock = Promise.resolve();
			return this.getToken.lock = this.getToken.lock.then(async () => {
				if (title) {
					$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
					$doc.find(".loading-popup .swal2-html-container").html(`<div>获取状态中~</div>`);
				}

				let creds = {}, cap = {};
				let userId = "", clientId = "", credsKey = "", capKey = "";

				const clientVersion = "1.92.62";
				const timestamp = Date.now();

				// 提取信息
				const rawDeviceId = base.getStorage("deviceid") || "";
				const deviceId = /(\w{32})/.exec(rawDeviceId?.split?.(",")?.[0])?.[0] || ""; // 32 位设备 ID

				for (let i = 0; i < localStorage.length; i++) {
					const key = localStorage.key(i);
					const val = base.getStorage(key);

					if (key.startsWith("credentials_")) {
						creds = val || {};
						userId = creds?.user_id || "";
						clientId = key.split("_")[1];
						credsKey = key;
						capKey = `captcha_${clientId}`;
					} else if (key.startsWith("captcha_")) {
						cap = val || {};
						if (!clientId) {
							clientId = key.split("_")[1];
							capKey = key;
							credsKey = `credentials_${clientId}`;
						}
					}
				}

				// 基本校验，无客户端 ID 或设备 ID 直接抛错
				if (!clientId || !deviceId) throw new Error(`错误：<br/>请先登录网盘后再获取文件呢~`);

				// 检查并刷新 Credentials
				const credsExpiresAt = creds?.expires_at ? new Date(creds.expires_at).getTime() : 0;
				// 提前 60 秒算作过期，防止临界点请求失效
				const isCredsExpired = force || !creds?.access_token || Date.now() >= (credsExpiresAt - 60000);

				if (isCredsExpired) {
					if (!creds?.refresh_token) throw new Error(`错误：<br/>登录凭证已过期，且未检测到刷新令牌，请重新登录网盘~`);

					$doc.find(".loading-popup .swal2-html-container").html(`<div>登录凭证过期，正在获取新凭证~</div>`);

					try {
						const credsRes = await base.post(config.$xunlei.api.getAccessToken, {
							client_id: clientId,
							grant_type: "refresh_token",
							refresh_token: creds.refresh_token
						}, {
							"Content-Type": "application/json",
							"x-action": "401",
							"x-client-id": clientId,
							"x-device-id": rawDeviceId,
							"x-device-sign": deviceId,
							"x-protocol-version": "301",
							"x-sdk-version": "3.4.20"
						});

						if (credsRes?.access_token) {
							creds = {
								...creds,
								...credsRes,
								expires_at: new Date(timestamp + (credsRes.expires_in || 43200) * 1000).toISOString()
							};
							userId = creds.user_id || userId;
							base.setStorage(credsKey, creds);
						} else {
							throw new Error(credsRes?.error_description || credsRes?.error || "未知错误");
						}
					} catch (e) {
						throw new Error(`错误：<br/>身份凭证刷新失败：${e.message || e}`, { cause: e });
					}
				}

				// 检查并刷新 Captcha
				const capExpiresAt = cap?.expires_at ? new Date(cap.expires_at).getTime() : 0;
				const isCapExpired = force || !cap?.token || Date.now() >= (capExpiresAt - 60000);

				if (isCapExpired) {
					$doc.find(".loading-popup .swal2-html-container").html(`<div>验证令牌过期，正在获取新令牌~</div>`);

					try {
						const capRes = await base.post(config.$xunlei.api.getCaptchaToken, {
							client_id: clientId,
							action: "get:/drive/v1/about",
							device_id: deviceId,
							meta: {
								username: "",
								phone_number: "",
								email: "",
								package_name: location.host,
								client_version: clientVersion,
								captcha_sign: this._getCaptchaSign(clientId, clientVersion, location.host, deviceId, timestamp.toString()),
								timestamp: timestamp.toString(),
								user_id: userId
							}
						}, { "Content-Type": "application/json" });

						if (capRes?.captcha_token) {
							cap = {
								token: capRes.captcha_token,
								expires_at: new Date(timestamp + capRes.expires_in * 1000).toString()
							};
							base.setStorage(capKey, cap);
						} else {
							throw new Error(capRes?.error_description || capRes?.error || "未知错误");
						}
					} catch (e) {
						throw new Error(`错误：<br/>验证令牌刷新失败：${e.message || e}`, { cause: e });
					}
				}

				// 终极校验
				if (!creds?.access_token || !cap?.token) throw new Error(`错误：<br/>获取令牌失败，请重新登录网盘~`);

				return { credentials: creds, captcha: cap, device_id: deviceId };
			});
		},
		async getFileUrl(item, index, isRetry = false) {
			if (item.downloadUrl) return { index, downloadUrl: item.downloadUrl };

			// 获取当前内存中的 token
			const token = await this.getToken(false, false).catch(e => {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[迅雷云盘] 获取令牌失败", { cause: e });
			});

			const res = await base.get(config.$xunlei.api.getLink + item.id, {
				"Authorization": `${token.credentials?.token_type} ${token.credentials?.access_token}`,
				"Content-Type": "application/json",
				"X-Captcha-Token": token.captcha.token,
				"X-Device-Id": token.device_id
			});

			if (res.web_content_link) {
				return { index, downloadUrl: res.web_content_link };
			} else {
				// 令牌过期
				if (res.error_code == 9) {
					// 递归重试一次，isRetry=true 防止死循环
					if (!isRetry) {
						await this.getToken(true, false);
						return await this.getFileUrl(item, index, true);
					} else {
						return { index, downloadUrl: "获取下载地址失败，服务器说：页面的验证令牌过期了，请再重新获取一次吧~" };
					}
				}
				return {
					index,
					downloadUrl: `获取下载地址失败，${res.error_description ? "服务器说：" + res.error_description : "刷新后再试试吧~"}`
				};
			}
		},
		selectionFields: {
			dir: v => v.kind === "drive#folder",
			name: v => v.name,
			size: v => v.size,
		},
		async getLink(selection) {
			const selects = download.copySelection(selection) ?? this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => item.kind !== "drive#file")) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			if (temp.page === "home") {
				const batchSize = 15;
				let proc = 0;
				$doc.find(".loading-popup .loading-title").html(`地址获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);
				for (let i = 0; i < selects.length; i += batchSize) {
					const batch = selects.slice(i, i + batchSize);
					const queue = [];
					batch.forEach((item, localIndex) => {
						const globalIndex = i + localIndex;
						queue.push(this.getFileUrl(item, globalIndex)
							.then(val => {
								proc++;
								$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
								return val;
							}));
					});
					const res = await Promise.all(queue).catch(e => {
						if (e instanceof Error) throw e;
						throw new Error(e?.message || base.toString(e) || "[迅雷云盘] 获取下载地址失败", { cause: e });
					});
					res.forEach(val => {
						selects[val.index].downloadUrl = val.downloadUrl;
					});
					if (!Array.isArray(selection) || i + batchSize < selects.length) await base.sleep(1000);
				}
			} else {
				throw new Error("提示：<br/>页面错误~");
			}
			return download.finishLinks(selection, [selects, {
				get: {
					...this.selectionFields,
					link: v => v.downloadUrl,
					morror: v => base.getMirrorList(v, config.$xunlei.api.mirror),
				},
				headers: {},
				convert: {},
				dom: {
					tooltip: config.$xunlei.dom,
					download: {
						error: (error) => {
							if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
							if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
							if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
						}
					}
				}
			}]);
		},
		getSelectedList() {
			try {
				const doms = document.querySelectorAll(`[class*="SourceListItem__item--"]`), list = [];
				if (doms.length) for (const dom of doms) {
					const domVue = dom.__vue__;
					if (domVue?.selected?.includes?.(domVue.info.id)) list.push(domVue.info);
				}
				return base.clone(list);
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[迅雷云盘] 获取已勾选文件列表失败", { cause: e });
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/$/.test(path)) return "home";
			if (/^\/(s|share)\//.test(path)) return "share";
			return "";
		},
		async initPanLinker() {
			base.registerMenuCommand();
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				this.addButton();
			} else {
				this.addInitButton();
			}
			this.addPageListener();
		},
	};

	/**
	 * 光鸭云盘
	 * @author hmjz100
	 */
	const $guangya = {
		addPageListener() {
			this.getShareToken(true).catch(e => {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[光鸭云盘] 获取分享令牌失败", { cause: e });
			});
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$guangya !== true) return;
			base.adaptiveThemeOverride([
				["#ff6800", temp.color],
				["#F06200", `${temp.color}D0`],
				["#FFA70E", `${temp.color}20`],
				["#FFC30E", `${temp.color}10`],
			], "other");
			// base.addStyle(`${mount}-guangya`, "style", ``);
		},
		svg: `<span class="ant-btn-icon"><span role="img" aria-label="download" class="swangpan-icon swangpan-icon-download"><svg width="1em" height="1em" fill="none" viewBox="0 0 18 18"><path fill="currentColor" d="M13.134 4.25a4.25 4.25 0 0 1 4.25 4.25V12a4.75 4.75 0 0 1-4.75 4.75h-7A4.75 4.75 0 0 1 .884 12V8.5a4.25 4.25 0 0 1 4.25-4.25.75.75 0 0 1 0 1.5 2.75 2.75 0 0 0-2.75 2.75V12a3.25 3.25 0 0 0 3.25 3.25h7a3.25 3.25 0 0 0 3.25-3.25V8.5a2.75 2.75 0 0 0-2.75-2.75.75.75 0 0 1 0-1.5M9 1.25a.75.75 0 0 1 .75.75v9.19l1.72-1.72a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0l-3-3a.75.75 0 1 1 1.06-1.06l1.72 1.72V2A.75.75 0 0 1 9 1.25"></path></svg></span></span>`,
		addButton() {
			const $button = $(`<button class="ant-btn ant-btn-primary ant-btn-color-primary ant-btn-variant-solid ant-dropdown-trigger guangya-button pl-button">${this.svg}<span>下载助手</span>
				<ul class="pl-dropdown-menu">
					<li class="pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
					<li class="pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
					<li class="pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
					<li class="pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
					<li class="pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
					<li class="pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
					<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
					<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
					<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
				</ul>
			</button>`);
			base.waitForKeyElements(config.$guangya.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				$button.addClass([...document.querySelector(`[class*="ant-btn css-"]`).className.match(/css-[a-z0-9]+ css-var-[a-z0-9_]+/g) || []].join(' '));
				$button.find(".pl-dropdown-menu").css({ "top": "34px" });
				element.prepend(base.toolbar($button));
			});
			base.waitForKeyElements(config.$guangya.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				$button.addClass([...document.querySelector(`[class*="ant-btn css-"]`).className.match(/css-[a-z0-9]+ css-var-[a-z0-9_]+/g) || []].join(' '));
				$button.addClass("ant-btn-lg");
				$button.find(".pl-dropdown-menu").addClass("reverse").css({ "bottom": "46px" });
				element.append(base.toolbar($button));
			});
		},
		addInitButton() {
			const $button = $(`<button class="ant-btn ant-btn-primary ant-btn-color-primary ant-btn-variant-solid guangya-button pl-button-init">${this.svg}<span>点我点亮</span></button>`);
			$button.click(base.showInitDialog);
			base.waitForKeyElements(config.$guangya.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				$button.addClass([...document.querySelector(`[class*="ant-btn css-"]`).className.match(/css-[a-z0-9]+ css-var-[a-z0-9_]+/g) || []].join(' '));
				$button.find(".pl-dropdown-menu").css({ "top": "34px" });
				element.prepend($button);
			});
			base.waitForKeyElements(config.$guangya.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				$button.addClass([...document.querySelector(`[class*="ant-btn css-"]`).className.match(/css-[a-z0-9]+ css-var-[a-z0-9_]+/g) || []].join(' '));
				$button.addClass("ant-btn-lg");
				$button.find(".pl-dropdown-menu").css({ "bottom": "46px" });
				element.append($button);
			});
		},
		getToken() {
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取状态~</div>`);
			let credentials = {}, captcha = {};
			for (let i = 0; i < localStorage.length; i++) {
				if (/^credentials_/.test(localStorage.key(i))) {
					credentials = base.getStorage(localStorage.key(i));
					base.setStorage("");
				}
				if (/^captcha_[\w]{16}/.test(localStorage.key(i))) {
					captcha = base.getStorage(localStorage.key(i));
				}
			}
			const deviceid = /(\w{32})/.exec(base.getStorage("deviceid").split(","))[0];
			const token = {
				credentials,
				captcha,
				deviceid
			};
			return token;
		},
		async getShareToken(isWaitForType, token) {
			const url = new URL(window.location.href);

			const shareId = url.pathname.match?.(/\/s\/([^/?#]+)/)?.[1] || null;
			const urlCode = url.searchParams.get('code');

			let code = urlCode;

			if (!urlCode) {
				if (!code && this.getShareToken.code) {
					code = this.getShareToken.code;
				}
				if (!code && isWaitForType) {
					base.waitForKeyElements(`input.ant-input[type=text]`, (element) => {
						if (element.data('code-listener-bound')) return;
						element.data('code-listener-bound', true);
						element.on('input', (e) => {
							const val = e.target.value.trim();
							if (val) this.getShareToken.code = val;
						});
					});
					return;
				}
			}

			const res = await base.post(config.$guangya.api.getShareToken, { "shareId": shareId, "code": code }, { "Authorization": `${token.credentials?.token_type} ${token.credentials?.access_token}`, "Content-Type": "application/json", "X-Captcha-Token": token.captcha.captcha_token, "X-Device-Id": token.deviceid });

			if (res.data?.accessToken) return res.data.accessToken;
			else throw new Error(`提示：<br/>获取分享令牌失败，${res.msg ? "服务器说：" + res.msg + "。" : "刷新后再试试吧~"}`);
		},
		async getFileUrl(item, index, token, shareToken) {
			try {
				let res;
				if (item.downloadUrl) return { index, downloadUrl: item.downloadUrl };
				if (shareToken) {
					res = await base.post(config.$guangya.api.getShareLink, { "fileId": item.fileId, "accessToken": shareToken }, { "Authorization": `${token.credentials?.token_type} ${token.credentials?.access_token}`, "Content-Type": "application/json", "X-Captcha-Token": token.captcha.captcha_token, "X-Device-Id": token.deviceid });
				} else {
					res = await base.post(config.$guangya.api.getLink, { "fileId": item.fileId }, { "Authorization": `${token.credentials?.token_type} ${token.credentials?.access_token}`, "Content-Type": "application/json", "X-Captcha-Token": token.captcha.captcha_token, "X-Device-Id": token.deviceid });
				}

				if (res.data?.signedURL || res.data?.downloadUrl) {
					return { index, downloadUrl: res.data?.signedURL ?? res.data?.downloadUrl };
				} else if (res?.code != null) {
					if (res.code == 9) return { index, downloadUrl: "获取下载地址失败，服务器说：页面验证过期了，刷新后再获取吧~" };
					if (res.code == 103) return { index, downloadUrl: "获取下载地址失败，服务器说：后端 RPC 响应超时。脚本建议：再重新获取一次~" };
					if (res.code == 207) return { index, downloadUrl: "获取下载地址失败，服务器说：分享者未打开免登录下载。请登录后下载~" };
					if (res.code == 254) return { index, downloadUrl: "获取下载地址失败，服务器说：网页端非会员下载文件大小超过限制，请开通会员或使用客户端下载~" };
					return { index, downloadUrl: `获取下载地址失败，${res.msg ? "服务器说：" + res.msg + "。" : "服务器说：" + res.code}` };
				} else {
					return { index, downloadUrl: `获取下载地址失败，${res.msg ? "服务器说：" + res.msg + "。" : "刷新后再试试吧~"}` };
				}
			} catch {
				throw new Error("提示：<br/>请先登录网盘后再刷新页面呢~");
			}
		},
		selectionFields: {
			dir: v => v.resType == 2,
			name: v => v.fileName,
			size: v => v.fileSize,
		},
		async getLink(selection) {
			const selects = download.copySelection(selection) ?? await this.getSelectedList().catch(() => []);
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => item.resType == 2)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			if (temp.page === "home") {
				const token = this.getToken();
				const batchSize = 15;
				let proc = 0;
				$doc.find(".loading-popup .loading-title").html(`地址获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);
				for (let i = 0; i < selects.length; i += batchSize) {
					const batch = selects.slice(i, i + batchSize);
					const queue = [];
					batch.forEach((item, localIndex) => {
						const globalIndex = i + localIndex;
						queue.push(this.getFileUrl(item, globalIndex, token)
							.then(val => {
								proc++;
								$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
								return val;
							}));
					});
					const res = await Promise.all(queue).catch(e => {
						if (e instanceof Error) throw e;
						throw new Error(e?.message || base.toString(e) || "[光鸭云盘] 获取文件下载地址失败", { cause: e });
					});
					res.forEach(val => {
						selects[val.index].downloadUrl = val.downloadUrl;
					});
					if (!Array.isArray(selection) || i + batchSize < selects.length) await base.sleep(1000);
				}
			} else if (temp.page === "share") {
				const token = this.getToken();
				const shareToken = await this.getShareToken(false, token).catch(e => {
					if (e instanceof Error) throw e;
					throw new Error(e?.message || base.toString(e) || "[光鸭云盘] 获取分享令牌失败", { cause: e });
				});
				const batchSize = 15;
				let proc = 0;
				$doc.find(".loading-popup .loading-title").html(`地址获取中`);
				$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);
				for (let i = 0; i < selects.length; i += batchSize) {
					const batch = selects.slice(i, i + batchSize);
					const queue = [];
					batch.forEach((item, localIndex) => {
						const globalIndex = i + localIndex;
						queue.push(this.getFileUrl(item, globalIndex, token, shareToken)
							.then(val => {
								proc++;
								$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
								return val;
							}));
					});
					const res = await Promise.all(queue).catch(e => {
						if (e instanceof Error) throw e;
						throw new Error(e?.message || base.toString(e) || "[光鸭云盘] 获取文件下载地址失败", { cause: e });
					});
					res.forEach(val => {
						selects[val.index].downloadUrl = val.downloadUrl;
					});
					if (!Array.isArray(selection) || i + batchSize < selects.length) await base.sleep(1000);
				}
			} else {
				throw new Error("提示：<br/>页面错误~");
			}
			return download.finishLinks(selection, [selects, {
				get: {
					...this.selectionFields,
					link: v => v.downloadUrl,
				},
				headers: {
					"User-Agent": config.$guangya.api.ua.downloadLink
				},
				convert: {},
				dom: {
					tooltip: config.$guangya.dom,
					download: {
						error: (error) => {
							if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
							if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
							if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
						}
					}
				}
			}]);
		},
		async getSelectedList() {
			try {
				let selectedList = [];
				const reactDom = document.querySelector(`.swangpan-file-list__root[data-ui="file-list"]`);
				const reactObj = base.findReact(reactDom);
				const props = reactObj.pendingProps;
				if (props) {
					const fileList = props.model.items;
					selectedList = fileList.filter(v => v.selected).map(v => v.record);
				}
				return selectedList;
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[光鸭云盘] 获取已勾选文件列表失败", { cause: e });
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/$/.test(path)) return "home";
			if (/^\/(s|share)\//.test(path)) return "share";
			return "";
		},
		async initPanLinker() {
			base.registerMenuCommand();
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				this.addButton();
			} else {
				this.addInitButton();
			}
			this.addPageListener();
		},
	};

	/**
	 * 夸克网盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $quark = {
		addPageListener() {
			$doc.on("click", ".pl-button-save", async (e) => {
				e.preventDefault();
				const selections = temp.main.getSelectedList();
				if (selections.length === 0) {
					return message.error("提示：<br/>请勾选要保存到网盘的文件哦~");
				}
				message.info("提示：<br/>因网盘限制，请保存到自己网盘后再去下载哦~");
				await base.sleep(500);
				document.querySelector(".share-path").click();
				base.waitForKeyElements(".btn-file.btn-file-primary.confirm-btn", (element) => {
					element.one("click", async () => {
						await base.sleep(1000);
						document.querySelector(".share-save").click();
					});
					return true;
				}, true)
			});
		},
		greenerPage() {
			base.waitForKeyElements(`[class*="Activity--video-toolbar-activity"]`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(`span[class*="SectionHeaderController--icon-download"]`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(`div[class*="SectionHeaderController--download-popover"]`, (tag) => {
				tag.find(".ant-popover-arrow").css({ "left": "75%" });
			}, true);
			base.waitForKeyElements(`div[class*="DetailLayout--client-download"]`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".next-box.share-right-side-content", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(`[class*="DetailLayout--container"] .feature-screen`, (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".ant-modal-content .ant-modal-body .right-wrap", (tag) => {
				if (tag.find(".hint").text().includes("客户端")) tag.fadeOut();
			}, true);
			base.waitForKeyElements(".pc-member-entrance span.button-text", (tag) => {
				tag.text("会员中心");
				const observer = new MutationObserver(mutations => {
					mutations.forEach(() => {
						if (tag.text() === "会员中心") return;
						tag.text("会员中心");
					});
				});
				const config = { subtree: true, characterData: true, childList: true };
				observer.observe(tag[0], config);
			}, true);
			base.waitForKeyElements(".pc-member-entrance .tips", (tag) => {
				tag.fadeOut();
			}, true);
			base.waitForKeyElements(".modal .modal-content .halo-animated-background .halo-content .pay-modal .close", (tag) => {
				tag[0].click();
			}, true);
			base.waitForKeyElements(".modal .modal-content .halo-animated-background .halo-content .red-envelope .close", (tag) => {
				tag[0].click();
			}, true);
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$quark !== true) return;
			base.adaptiveThemeOverride([
				["#0d53ff", temp.color],
				["#e6f1ff", `${temp.color}20`],
				["#f0faff", `${temp.color}20`],
				["#7da3ff", `${temp.color}D0`],
				["#ddd", `${temp.color}D0`],
				["17,17,17,.9", base.hexToRgba(`${temp.color}D0`)],
				["40,40,255,.04", base.hexToRgba(`${temp.color}20`)],
				["#f7f7ff", "transparent"],
				["238,247,255,0", base.hexToRgba(`${temp.color}00`)],
			]);
			base.addStyle(`${mount}-quark`, "style", `.file-list .hover-oper .hover-transparent-bg{background:transparent!important} .ant-checkbox-wrapper .ant-checkbox-checked .ant-checkbox-inner,.ant-checkbox-wrapper .ant-checkbox-indeterminate .ant-checkbox-inner:after{background-color:${temp.color}!important}`);
		},
		svg: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNiI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTUgNHYxSDIuNWEuNS41IDAgMCAwLS41LjV2OGEuNS41IDAgMCAwIC41LjVoMTFhLjUuNSAwIDAgMCAuNS0uNXYtOGEuNS41IDAgMCAwLS41LS41SDExVjRoMi41QTEuNSAxLjUgMCAwIDEgMTUgNS41djhhMS41IDEuNSAwIDAgMS0xLjUgMS41aC0xMUExLjUgMS41IDAgMCAxIDEgMTMuNXYtOEExLjUgMS41IDAgMCAxIDIuNSA0em0zLjUtM3Y2LjVoMWwuMDg1LjAwN0EuNS41IDAgMCAxIDkuOSA4LjNsLTEuNDkyIDEuOTktLjAwOC4wMTRhLjUuNSAwIDAgMS0uOC0uMDA0bC0xLjUtMi0uMDQ2LS4wNzNBLjUuNSAwIDAgMSA2LjUgNy41aDFWMXoiLz48L3N2Zz4=",
		addButton() {
			base.waitForKeyElements(config.$quark.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="ant-dropdown-trigger pl-button" style="display: inline-block;">
					<div class="ant-upload ant-upload-select ant-upload-select-text">
						<ul class="pl-dropdown-menu" style="top:35px">
							<li class="pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
							<li class="pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
							<li class="pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
							<li class="pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
							<li class="pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
							<li class="pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
							<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
							<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
							<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
						</ul>
						<button class="ant-btn ant-btn-primary quark-button">
							<img class="btn-icon" src="${temp.main.svg}">
							<span>下载助手</span>
						</button>
					</div>
				</div>`);
				$button.css({ "margin-right": "16px" });
				element.prepend(base.toolbar($button));
			});
			base.waitForKeyElements(config.$quark.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="ant-btn btn-file ant-btn-primary pl-button quark-button">
					<img class="btn-icon" src="${temp.main.svg}"><span>下载助手</span>
					<ul class="pl-dropdown-menu reverse" style="bottom:22px;left:0">
						<li class="pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
						<li class="pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
						<li class="pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
						<li class="pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
						<li class="pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
						<li class="pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</button>`);
				$button.css({ "height": "36px", "margin-left": "16px", "border-radius": "6px", "display": "inline-block" });
				element.append(base.toolbar($button));
			});
		},
		addInitButton() {
			base.waitForKeyElements(config.$quark.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<button class="ant-btn ant-btn-primary quark-button pl-button-init"><img class="btn-icon" src="${temp.main.svg}"><span>点我点亮</span></button>`);
				$button.css({ "margin-right": "16px", "display": "inline-block" });
				$button.click(base.showInitDialog);
				element.prepend($button);
			});
			base.waitForKeyElements(config.$quark.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="ant-btn btn-file ant-btn-primary pl-button-init quark-button"><img class="btn-icon" src="${temp.main.svg}"><span>点我点亮</span></button>`);
				$button.css({ "height": "36px", "margin-left": "16px", "border-radius": "6px", "display": "inline-block" });
				$button.click(base.showInitDialog);
				element.append($button);
			});
		},
		async getSocialToken() {
			const now = Date.now();
			// 检查缓存的令牌
			const cachedToken = base.getValue("quark_social_token");
			if (cachedToken && cachedToken.token && cachedToken.expired_timestamp) {
				// 如果令牌未过期（预留60秒缓冲时间），直接返回缓存的令牌
				if (cachedToken.expired_timestamp > now + 60000) {
					return cachedToken.token;
				}
			}
			const time = Math.floor(now / 1e3);
			const res = await base.post(config.$quark.api.getSocialToken, { "conversation_id": "300000" + time, "conversation_type": 3, "msg_id": time + "000" }, { "Content-Type": "application/json", "Cookie": String(document.cookie), "User-Agent": config.$quark.api.ua.main });
			if (!res || res.code !== 0 || !res.data?.token) {
				if (res.code == 31001) throw new Error("提示：<br/>请先登录网盘~<br/>代码：" + res.code);
				if (res.code || res.message) {
					throw new Error(`提示：<br/>获取令牌失败了~<br/>${res.code ? res.code : ""} ${res.message ? res.message : ""}`);
				} else {
					throw new Error("提示：<br/>获取令牌失败，刷新网页后再试试吧~");
				}
			}
			// 缓存令牌数据
			base.setValue("quark_social_token", res.data);
			return res?.data?.token || "";
		},
		selectionFields: {
			dir: v => v.file === false,
			name: v => v.file_name,
			size: v => v.size,
		},
		async getLink(selection) {
			let selects = download.copySelection(selection) ?? this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => !item.file)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			if (temp.page === "home") {
				const data = [];
				const batchSize = 15;
				let proc = 0;
				selects = selects.filter(item => item.file === true)
				for (let i = 0; i < selects.length; i += batchSize) {
					// 获取当前批次文件
					const batch = selects.slice(i, i + batchSize);
					const fids = batch.map(item => item.fid);
					const token = await this.getSocialToken().catch(() => "");
					// 发起请求获取地址
					const res = await base.post(config.$quark.api.getLink, { "fids": fids, "speedup_session": "", "token": token }, { "Content-Type": "application/json", "Cookie": String(document.cookie), "User-Agent": config.$quark.api.ua.main });

					if (!res) throw new Error("无法获取下载地址，请刷新重试");
					if (res.code !== 0 || !res.data) {
						if (res.code == 31001) throw new Error("提示：<br/>请先登录网盘~<br/>代码：" + res.code);
						if (res.code == 23018) {
							const fid = res.message?.match(/\[([a-f0-9]{32})\]/)?.[1];
							const item = batch.find(item => item.fid === fid);
							throw new Error(`提示：<br/>超出游客可获取大小限制<br/>请登录后获取哦~${item?.file_name ? `<br/>文件：${item.file_name}` : ""}`);
						}
						base.delValue("quark_social_token");
						if (res.code || res.message) {
							throw new Error(`提示：<br/>获取地址失败了~<br/>${res.code ? res.code : ""} ${res.message ? res.message : ""}`);
						} else {
							throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
						}
					}

					// 合并响应数据
					if (res.data) data.push(...res.data);
					// 更新处理进度
					proc += batch.length;
					// 更新UI显示
					$doc.find(".loading-popup .loading-title").html(`地址获取中`);
					$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
					// 请求间隔节流
					if (!Array.isArray(selection) || i + batchSize < selects.length) await base.sleep(1000);
				}
				return download.finishLinks(selection, [data, {
					get: {
						...this.selectionFields,
						link: v => v.download_url,
					},
					headers: { "User-Agent": config.$quark.api.ua.main, "Cookie": String(document.cookie) },
					convert: {},
					dom: {
						tooltip: config.$quark.dom,
						download: {
							error: (error) => {
								if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
								if (error?.status == 412) return ` 服务器说：需要登录才能下载~`;
								if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
								if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
							}
						}
					}
				}]);
			} else if (temp.page === "share") {
				const pwd_id = unsafeWindow.factStat?.ut?.baseParams?.pwd_id || // fast
					unsafeWindow.factStat?.wa?.customStatParams?.pwd_id || // drive
					location.pathname.match(/^\/(?:s|share)\/([a-zA-Z0-9]+)/)?.[1]; // 兜底
				if (!pwd_id) throw new Error("错误：<br/>无法提取分享 ID~");

				temp.pugs = temp.pugs || base.standCookies(document.cookie, "cookie")?.__pugs || "";
				const cookie = () => `__pugs=${temp.pugs}`;

				const data = [];
				const batchSize = 15;
				let proc = 0;
				selects = selects.filter(item => item.file === true)
				for (let i = 0; i < selects.length; i += batchSize) {
					// 获取当前批次文件
					const batch = selects.slice(i, i + batchSize);
					const fids = batch.map(item => item.fid);
					const fids_token = batch.map(item => item.share_fid_token);
					const token = await this.getSocialToken().catch(() => "");
					// 发起请求获取地址
					let res = await base.post(config.$quark.api.getLink, { "fids": fids, "fids_token": fids_token, pwd_id, "stoken": batch[0].stoken, "speedup_session": "", "token": token }, { "Content-Type": "application/json", "Cookie": cookie(), "User-Agent": config.$quark.api.ua.main }, "json", true, true);
					if (res?.responseHeaders?.["Set-Cookie"]?.__pugs) temp.pugs = res?.responseHeaders?.["Set-Cookie"]?.__pugs;
					res = res.responseDecode ?? res.response ?? res.responseText;
					if (!res) throw new Error("无法获取下载地址，请刷新重试");
					if (res.code !== 0 || !res.data) {
						if (res.code == 31001) throw new Error("提示：<br/>请先登录网盘~<br/>代码：" + res.code);
						if (res.code == 23018) {
							const fid = res.message?.match(/\[([a-f0-9]{32})\]/)?.[1];
							const item = batch.find(item => item.fid === fid);
							throw new Error(`提示：<br/>超出游客可获取大小限制<br/>请登录后获取哦~${item?.file_name ? `<br/>文件：${item.file_name}` : ""}`);
						}

						if (res.code || res.message) {
							throw new Error(`提示：<br/>获取地址失败了~<br/>${res.code ? res.code : ""} ${res.message ? res.message : ""}`);
						} else {
							throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
						}
					}

					// 合并响应数据
					if (res.data) data.push(...res.data);
					// 更新处理进度
					proc += batch.length;
					// 更新UI显示
					$doc.find(".loading-popup .loading-title").html(`地址获取中`);
					$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
					// 请求间隔节流
					if (!Array.isArray(selection) || i + batchSize < selects.length) await base.sleep(1000);
				}
				return download.finishLinks(selection, [data, {
					get: {
						...this.selectionFields,
						link: v => v.download_url,
					},
					headers: {
						"User-Agent": config.$quark.api.ua.main,
						"Cookie": temp.pugs ? cookie() : String(document.cookie)
					},
					convert: {},
					dom: {
						tooltip: config.$quark.dom,
						download: {
							error: (error) => {
								if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
								if (error?.status == 412) return ` 服务器说：需要登录才能下载~`;
								if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
								if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
							}
						}
					}
				}]);
			} else {
				throw new Error("提示：<br/>页面错误~");
			}
		},
		getSelectedList() {
			try {
				const selectedList = [];
				const reactDom = document.getElementsByClassName("file-list")[0];
				const reactObj = base.findReact(reactDom);
				const props = reactObj.props;
				if (props) {
					const stoken = props.stoken || "";
					const fileList = props.list || [];
					const selectedKeys = props.selectedRowKeys || [];
					fileList.forEach(val => {
						if (selectedKeys.includes(val.fid)) selectedList.push({ ...val, stoken });
					});
				}
				return selectedList;
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[夸克网盘] 获取已勾选文件列表失败", { cause: e });
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/(list)/.test(path)) return "home";
			if (/^\/(s|share)\//.test(path)) return "share";
			return "";
		},
		async initPanLinker() {
			base.registerMenuCommand();
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				this.addButton();
			} else {
				this.addInitButton();
			}
			this.addPageListener();
		},
	};

	/**
	 * UC网盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $uc = {
		addPageListener() {
			$doc.on("click", ".pl-button-save", async (e) => {
				e.preventDefault();
				const selections = temp.main.getSelectedList();
				if (selections.length === 0) {
					return message.error("提示：<br/>请勾选要保存到网盘的文件哦~");
				}
				message.info("提示：<br/>因网盘限制，请保存到自己网盘后再去下载哦~");
				await base.sleep(500);
				document.querySelector(".file-info_r").click();
			});
		},
		greenerPage() {
			base.waitForKeyElements(`[class*="VideoDetail--content-footer"]`, (tag) => {
				tag.children().each((_, element) => {
					const $child = $(element);
					if ($child.text().includes("手机客户端")) $child.hide();
				});
			}, true);
			base.waitForKeyElements(`[class*="PCLandingBanner--ad-block"]`, (tag) => {
				tag.hide();
			}, true);
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$uc !== true) return;
			base.adaptiveThemeOverride([
				["#12161a", temp.color],
				["#e6f1ff", `${temp.color}20`],
				["#f0faff", `${temp.color}20`],
				["#7da3ff", `${temp.color}D0`],
				["#ddd", `${temp.color}D0`],
				["17,17,17,.9", base.hexToRgba(`${temp.color}D0`)],
				["40,40,255,.04", base.hexToRgba(`${temp.color}20`)],
				["#f7f7ff", "transparent"],
				["238,247,255,0", base.hexToRgba(`${temp.color}00`)],
			]);
			base.addStyle(`${mount}-uc`, "style", `.file-list .hover-oper .hover-transparent-bg{background:transparent!important}`);
		},
		svg: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjIiIGhlaWdodD0iMjIiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iMiI+PHBhdGggc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBkPSJNOSAxMmwyIDIgMi0yeiIvPjxwYXRoIGQ9Ik0xNCA4aDEuNTUzYy44NSAwIDEuMTYuMDkzIDEuNDcuMjY3LjMxMS4xNzQuNTU2LjQzLjcyMi43NTYuMTY2LjMyNi4yNTUuNjUuMjU1IDEuNTR2NC44NzNjMCAuODkyLS4wODkgMS4yMTUtLjI1NSAxLjU0LS4xNjYuMzI3LS40MS41ODMtLjcyMi43NTctLjMxLjE3NC0uNjIuMjY3LTEuNDcuMjY3SDYuNDQ3Yy0uODUgMC0xLjE2LS4wOTMtMS40Ny0uMjY3YTEuNzc4IDEuNzc4IDAgMDEtLjcyMi0uNzU2Yy0uMTY2LS4zMjYtLjI1NS0uNjUtLjI1NS0xLjU0di00Ljg3M2MwLS44OTIuMDg5LTEuMjE1LjI1NS0xLjU0LjE2Ni0uMzI3LjQxLS41ODMuNzIyLS43NTcuMzEtLjE3NC42Mi0uMjY3IDEuNDctLjI2N0gxMSIvPjxwYXRoIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZD0iTTExIDN2MTAiLz48L2c+PC9zdmc+",
		addButton() {
			base.waitForKeyElements(config.$uc.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<div class="ant-dropdown-trigger pl-button">
					<button class="uc-button ant-btn btn-file ant-btn-primary">
						<img class="uc-btn-icon" src="${temp.main.svg}"><span>下载助手</span>
					</button>
					<ul class="pl-dropdown-menu" style="top:39px;">
						<li class="pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
						<li class="pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
						<li class="pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
						<li class="pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
						<li class="pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
						<li class="pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</div>`);
				$button.css({ "margin-right": "10px", "display": "inline-block" });
				element.prepend(base.toolbar($button));
			});
			base.waitForKeyElements(config.$uc.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<div class="ant-dropdown-trigger pl-button">
					<button class="uc-button ant-btn btn-file ant-btn-primary" style="height:40px;">
						<img class="uc-btn-icon" src="${temp.main.svg}"><span>下载助手</span>
					</button>
					<ul class="pl-dropdown-menu">
						<li class="pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
						<li class="pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
						<li class="pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
						<li class="pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
						<li class="pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
						<li class="pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</div>`);
				$button.css({ "margin-left": "10px", "display": "inline-block" });
				element.append(base.toolbar($button));
			});
		},
		addInitButton() {
			const $button = $(`<div class="ant-dropdown-trigger pl-button-init"><button class="uc-button ant-btn btn-file ant-btn-primary" style="height:40px;"><img class="uc-btn-icon" src="${temp.main.svg}"><span>点我点亮</span></button></div>`);
			$button.click(base.showInitDialog);
			base.waitForKeyElements(config.$uc.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				$button.css({ "margin-right": "10px", "display": "inline-block" });
				element.prepend($button);
			});
			base.waitForKeyElements(config.$uc.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				$button.css({ "margin-left": "10px", "display": "inline-block" });
				element.append($button);
			});
		},
		selectionFields: {
			dir: v => v.file === false,
			name: v => v.file_name,
			size: v => v.size,
		},
		async getLink(selection) {
			let selects = download.copySelection(selection) ?? this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => !item.file)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			if (temp.page === "home") {
				const data = [];
				const batchSize = 15;
				let proc = 0;
				selects = selects.filter(item => item.file === true)
				for (let i = 0; i < selects.length; i += batchSize) {
					// 获取当前批次文件
					const batch = selects.slice(i, i + batchSize);
					const fids = batch.map(item => item.fid);
					// 发起请求获取地址
					const res = await base.post(config.$uc.api.getLink, { "fids": fids }, { "Content-Type": "application/json", "Cookie": String(document.cookie), "User-Agent": config.$uc.api.ua.main, "Sec-Ch-Ua": config.$uc.api.ua.secCh });

					if (!res) throw new Error("无法获取下载地址，请刷新重试");
					if (res.code !== 0 || !res.data) {
						if (res.code == 31001) throw new Error("提示：<br/>请先登录网盘~<br/>代码：" + res.code);
						if (res.code == 23018) {
							const fid = res.message?.match(/\[([a-f0-9]{32})\]/)?.[1];
							const item = batch.find(item => item.fid === fid);
							throw new Error(`提示：<br/>超出游客可获取大小限制<br/>请登录后获取哦~${item?.file_name ? `<br/>文件：${item.file_name}` : ""}`);
						}

						if (res.code || res.message) {
							throw new Error(`提示：<br/>获取地址失败了~<br/>${res.code ? res.code : ""} ${res.message ? res.message : ""}`);
						} else {
							throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
						}
					}

					// 合并响应数据
					if (res.data) data.push(...res.data);
					// 更新处理进度
					proc += batch.length;
					// 更新UI显示
					$doc.find(".loading-popup .loading-title").html(`地址获取中`);
					$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
					// 请求间隔节流
					if (!Array.isArray(selection) || i + batchSize < selects.length) await base.sleep(1000);
				}
				return download.finishLinks(selection, [data, {
					get: {
						...this.selectionFields,
						link: v => v.download_url,
					},
					headers: { "Cookie": String(document.cookie), "User-Agent": config.$uc.api.ua.main, "Sec-Ch-Ua": config.$uc.api.ua.secCh },
					convert: {},
					dom: {
						tooltip: config.$uc.dom,
						download: {
							error: (error) => {
								if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
								if (error?.responseText?.includes?.("require login")) return ` 服务器说：需要登录才能下载~`;
								if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
								if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
							}
						}
					}
				}]);
			} else if (temp.page === "share") {
				const pwd_id = unsafeWindow.factStat?.ut?.baseParams?.pwd_id || // fast
					unsafeWindow.factStat?.wa?.customStatParams?.pwd_id || // drive
					location.pathname.match(/^\/(?:s|share)\/([a-zA-Z0-9]+)/)?.[1]; // 兜底
				if (!pwd_id) throw new Error("错误：<br/>无法提取分享 ID~");

				const data = [];
				const batchSize = 15;
				let proc = 0;
				selects = selects.filter(item => item.file === true)
				for (let i = 0; i < selects.length; i += batchSize) {
					// 获取当前批次文件
					const batch = selects.slice(i, i + batchSize);
					const fids = batch.map(item => item.fid);
					const fids_token = batch.map(item => item.share_fid_token);
					// 发起请求获取地址
					const res = await base.post(config.$uc.api.getLink, { "fids": fids, "fids_token": fids_token, pwd_id, "stoken": batch[0].stoken }, { "Content-Type": "application/json", "Cookie": String(document.cookie), "User-Agent": config.$uc.api.ua.main, "Sec-Ch-Ua": config.$uc.api.ua.secCh });

					if (!res) throw new Error("无法获取下载地址，请刷新重试");
					if (res.code !== 0 || !res.data) {
						if (res.code == 31001) throw new Error("提示：<br/>请先登录网盘~<br/>代码：" + res.code);
						if (res.code == 23018) {
							const fid = res.message?.match(/\[([a-f0-9]{32})\]/)?.[1];
							const item = batch.find(item => item.fid === fid);
							throw new Error(`提示：<br/>超出游客可获取大小限制<br/>请登录后获取哦~${item?.file_name ? `<br/>文件：${item.file_name}` : ""}`);
						}

						if (res.code || res.message) {
							throw new Error(`提示：<br/>获取地址失败了~<br/>${res.code ? res.code : ""} ${res.message ? res.message : ""}`);
						} else {
							throw new Error("提示：<br/>获取下载地址失败，刷新网页后再试试吧~");
						}
					}

					// 合并响应数据
					if (res.data) {
						data.push(...res.data);
					}
					// 更新处理进度
					proc += batch.length;
					// 更新UI显示
					$doc.find(".loading-popup .loading-title").html(`地址获取中`);
					$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
					// 请求间隔节流
					if (!Array.isArray(selection) || i + batchSize < selects.length) await base.sleep(1000);
				}
				return download.finishLinks(selection, [data, {
					get: {
						...this.selectionFields,
						link: v => v.download_url,
					},
					headers: { "Cookie": String(document.cookie), "User-Agent": config.$uc.api.ua.main, "Sec-Ch-Ua": config.$uc.api.ua.secCh },
					convert: {},
					dom: {
						tooltip: config.$uc.dom,
						download: {
							error: (error) => {
								if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
								if (error?.responseText?.includes?.("require login")) return ` 服务器说：需要登录才能下载~`;
								if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
								if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
							}
						}
					}
				}]);
			} else {
				throw new Error("提示：<br/>页面错误~");
			}
		},
		getSelectedList() {
			try {
				const selectedList = [];
				const reactDom = document.getElementsByClassName("file-list")[0];
				const reactObj = base.findReact(reactDom);
				const props = reactObj.props;
				if (props) {
					const stoken = props.stoken || "";
					const fileList = props.list || [];
					const selectedKeys = props.selectedRowKeys || [];
					fileList.forEach(val => {
						if (selectedKeys.includes(val.fid)) selectedList.push({ ...val, stoken });
					});
				}
				return selectedList;
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[UC 网盘] 获取已勾选文件列表失败", { cause: e });
			}
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/(list)/.test(path)) return "home";
			if (/^\/(s|share)\//.test(path)) return "share";
			return "";
		},
		async initPanLinker() {
			base.registerMenuCommand();
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				this.addButton();
			} else {
				this.addInitButton();
			}
			this.addPageListener();
		},
	};

	/**
	 * 123云盘
	 * @author 油小猴
	 * @author hmjz100
	 */
	const $123pan = {
		greenerPage() {
			// 旧版 分享 登录按钮
			base.waitForKeyElements(".cent > .cent-not-login > .ant-btn", (tag) => {
				if (tag.hasClass("reg") || tag.hasClass("log")) return;
				tag.addClass("reg");
				tag.removeClass("loginRight");
				tag.find("span").text("注册");
				if (tag.next().hasClass("log")) return;
				const button = $(`<button class="ant-btn ant-btn-default ant-btn-two-chinese-chars log loginRight" style="width:auto!important;height:auto!important;margin-left:10px!important"><span>登录</span></button>`);
				button.on("click", () => {
					const login = new URL(`https://user.123pan.cn/centerlogin`);
					login.searchParams.set("redirect_url", location.href);
					location.href = login;
				});
				tag.after(button);
			});
			// 旧版 分享 按钮去除文本
			base.waitForKeyElements(`.rightInfo .register:not(.pl-button, .pl-button-init),
				.homeClass > div > .ant-dropdown-trigger:not(.pl-button, .pl-button-init),
				.homeClass > div > .sysbut`, (tag) => {
				let hasTextNode = false;
				tag.contents().each((_, element) => {
					if (element.nodeType === 3 && $.trim(element.textContent)) {
						hasTextNode = true;
						return;
					}
				});
				if (!hasTextNode) return;
				tag.css({ "width": "38px" });
				tag.contents().each((_, element) => {
					if (element.nodeType === 3) $(element).remove();
				});
				tag.find("svg").css({ "margin-right": "0" });
			});
			// 新版 分享 登录按钮
			base.waitForKeyElements(".share-header_center > .share-header_center-not-login > .loginRight", (tag) => {
				if (tag.hasClass("reg") || tag.hasClass("log")) return;
				tag.addClass("reg").text("注册");
				if (tag.next().hasClass("log")) return;
				const button = $(`<button class="hbutton hbutton-primary hbutton-middle loginRight log" style="margin-left:10px!important"><span>登录</span></button>`);
				// 加个跳转到原页面也不难吧？
				button.on("click", () => {
					const login = new URL(`https://user.123pan.cn/centerlogin`);
					login.searchParams.set("redirect_url", location.href);
					location.href = login;
				});
				tag.after(button);
				try {
					const container = tag.closest(".share-header_center-not-login");
					if (container.length && !container.data("logObserverAttached")) {
						container.data("logObserverAttached", true);
						const observer = new MutationObserver((mutations) => {
							for (const m of mutations) {
								if (!m.removedNodes) continue;
								for (const n of m.removedNodes) {
									if (!(n instanceof HTMLElement)) continue;
									// 如果被移除的节点是注册按钮或其包含注册按钮的容器，则清理登录按钮
									if (n.classList && (n.classList.contains("reg") || n.querySelector && n.querySelector(".reg"))) {
										try { container.find(".log").remove(); } catch { }
									}
								}
							}
						});
						observer.observe(container[0], { childList: true, subtree: true });
						container.data("logObserver", observer);
					}
				} catch { }
			});
			// 新版 分享 超限登录
			base.waitForKeyElements(".login-footer-240828", (tag) => {
				if (tag.find(".replaced").length) return;
				tag.children().each((_, element) => {
					const $child = $(element);
					if ($child.hasClass("pointer-text")) {
						const button = $(`<button class="hbutton hbutton-primary hbutton-middle replaced"><span>${$child.text()}</span></button>`);
						button.on("click", () => {
							if ($child.text().includes("登录")) {
								const login = new URL(`https://user.123pan.cn/centerlogin`);
								login.searchParams.set("redirect_url", location.href);
								location.href = login;
							} else {
								return $child.click();
							}
						});
						$child.after(button);
						$child.hide();
					}
				});
			}, true);
			// 旧版 主页 播放器会员广告
			base.waitForKeyElements(".new-menu-item-image, .special-menu-item-container-migration--label, .sider-member-btn, .video-new-user-tips", (tag) => {
				if (tag.is(":hidden")) return;
				tag.hide();
			}, true);
			// 新版 主页 顶栏会员中心按钮广告
			base.waitForKeyElements(`[class^="frontendLayoutHeaderRight"] > a[class^="memberButtonLink"]`, (tag) => {
				const next = tag.next("a[class*='ButtonInviteNew']");
				if (tag.is(":hidden") || !next.length) return;
				tag.hide();
				const button = next.clone();
				button.find("img").hide();
				button.attr("href", tag.attr("href"));
				button.text("会员中心");
				button.on("click", () => { tag.click() });
				tag.after(button);
			}, true);
			// 新版 主页 顶栏会员中心按钮广告
			base.waitForKeyElements(`[class^="frontendLayoutHeaderRight"] > a[class*="ButtonInviteNew"]`, (tag) => {
				if (tag.find(`[class*="ButtonInviteNew-image"]`).is(":hidden")) return;
				tag.find(`[class*="ButtonInviteNew-image"]`).hide();
			}, true);
			// 新版 主页/分享 顶部会员广告
			base.waitForKeyElements(`.mfy-main-layout__head > [class*="carousel"]:has([class^="vipBanner"]), .mfy-main-layout__head > .ant-carousel:has(.VipBanner), .app-wrap>div[style*="100%"]:has(img[src*="banner"])`, (tag) => {
				tag.hide();
			}, true);
			// 新版 主页 弹窗会员广告
			base.waitForKeyElements(`[class^="splashScreenModal"]:has([class*="splashScreenModal__image"][style*="ad"]), .splash-screen-modal:has([class*="image"][style*="ad"])`, (tag) => {
				tag.hide();
				tag.find(`button[class*="close"]`).click();
			}, true);

			// 分享 手机二维码
			base.waitForKeyElements(`.rightInfo > [class*="mfy_h-popover-module__root"]:has(.qrcode_btn)`, (tag) => {
				tag.hide();
			}, true);
		},
		beautifyPage() {
			if (base.getValue("setting_ui_theme").custom.$123pan !== true) return;
			base.adaptiveThemeOverride([
				["#597dfc", temp.color],
				["#5a7cfc", temp.color],
				["#2A82E4", temp.color],
				["#51a1f0", temp.color],
				["#597DFC", temp.color],
				["#40a9ff", temp.color],
				["#3c80ff", temp.color],
				["#3C80FF", temp.color],
				["#1677ff", temp.color],
				["#1890ff", temp.color],
				["#0958d9", temp.color],
				["#F0F8FF", `${temp.color}10`],
				["#f0f9ff", `${temp.color}20`],
				["#F2F5FF", `${temp.color}20`],
				["#C5E1FF", `${temp.color}20`],
				["#2961D9", `${temp.color}20`],
				["#b8d8ff", `${temp.color}20`],
				["#325cf0", `${temp.color}D0`],
				["#66A1FF", `${temp.color}D0`],
				["#69b1ff", `${temp.color}D0`],
				["60, 128, 255", base.hexToRgba(temp.color)],
				["42, 130, 228", base.hexToRgba(temp.color)],
				["89, 125, 252", base.hexToRgba(temp.color)],
			]);
		},
		getToken() {
			$doc.find(".loading-popup .loading-title").html(`令牌获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取令牌~</div>`);
			const token = base.getStorage("authorToken");
			return token;
		},
		getUUID() {
			$doc.find(".loading-popup .loading-title").html(`用户标识获取中`);
			$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取用户标识~</div>`);
			const uuid = base.getStorage("LoginUuid");
			return uuid;
		},
		selectionFields: {
			dir: v => v.Type !== 0,
			name: v => v.FileName,
			size: v => v.Size,
		},
		async getLink(selection) {
			let selects = download.copySelection(selection) ?? this.getSelectedList();
			if (selects.length === 0) throw new Error("提示：<br/>请先勾选要下载的文件哦~");
			if (selects.every(item => item.Type !== 0)) throw new Error("提示：<br/>请打开文件夹后再勾选文件~");
			if (temp.page === "home") {
				const token = this.getToken();
				const uuid = this.getUUID();
				const batchSize = 15;
				let proc = 0;
				selects = selects.filter(item => item.Type === 0);
				for (let i = 0; i < selects.length; i += batchSize) {
					const batch = selects.slice(i, i + batchSize);
					const queue = [];
					$doc.find(".loading-popup .loading-title").html(`地址获取中`);
					$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);
					batch.forEach((item, localIndex) => {
						const globalIndex = i + localIndex;
						queue.push(this.getFileUrl(item, globalIndex, token, uuid, undefined)
							.then(val => {
								proc++;
								$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
								return val;
							}));
					});
					const res = await Promise.all(queue).catch(e => {
						if (e instanceof Error) throw e;
						throw new Error(e?.message || base.toString(e) || "[123云盘] 获取文件下载地址失败", { cause: e });
					});
					res.forEach(val => {
						selects[val.index].DownloadUrl = val.downloadUrl;
					});
					if (!Array.isArray(selection) || i + batchSize < selects.length) await base.sleep(1000);
				}
				return download.finishLinks(selection, [selects, {
					get: {
						...this.selectionFields,
						link: v => v.DownloadUrl || v.DownloadURL,
					},
					headers: {},
					convert: {},
					dom: {
						tooltip: config.$123pan.dom,
						download: {
							error(error) {
								if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
								if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
								if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
							}
						}
					}
				}]);
			} else if (temp.page === "share") {
				const token = this.getToken();
				const uuid = this.getUUID();
				const batchSize = 15;
				let proc = 0;
				selects = selects.filter(item => item.Type === 0);
				const pathSplit = location.pathname.split("/").filter(Boolean);
				const ShareKey = pathSplit[1];
				for (let i = 0; i < selects.length; i += batchSize) {
					const batch = selects.slice(i, i + batchSize);
					const queue = [];
					$doc.find(".loading-popup .loading-title").html(`地址获取中`);
					$doc.find(".loading-popup .swal2-html-container").html(`<div>正在获取文件对应的下载地址~</div>`);
					batch.forEach((item, localIndex) => {
						const globalIndex = i + localIndex;
						queue.push(this.getFileUrl(item, globalIndex, token, uuid, ShareKey)
							.then(val => {
								proc++;
								$doc.find(".loading-popup .swal2-html-container").html(`<div>已获取 ${proc} / ${selects.length} 个地址~</div>`);
								return val;
							}));
					});
					const res = await Promise.all(queue).catch(e => {
						if (e instanceof Error) throw e;
						throw new Error(e?.message || base.toString(e) || "[123云盘] 获取文件下载地址失败", { cause: e });
					});
					res.forEach(val => {
						selects[val.index].DownloadUrl = val.downloadUrl;
					});
					if (!Array.isArray(selection) || i + batchSize < selects.length) await base.sleep(1000);
				}
				return download.finishLinks(selection, [selects, {
					get: {
						...this.selectionFields,
						link: v => v.DownloadUrl || v.DownloadURL,
					},
					headers: {},
					convert: {},
					dom: {
						tooltip: config.$123pan.dom,
						download: {
							error(error) {
								if (!error?.status) return ` 服务器未返回状态，若是下载一段时间后中断，可能是服务器返回文件长度不匹配，请重试；若是直接中断，请检查您的网络、脚本管理器扩展或浏览器~`;
								if (error?.status == 403) return ` 服务器说：链接已过期，关闭窗口重新获取试试吧~`;
								if (error?.status == 204 || error?.statusText === "IDM") return ` 服务说：链接已被 IDM 捕获~`;
							}
						}
					}
				}]);
			} else {
				throw new Error("提示：<br/>页面错误~");
			}
		},
		async getFileUrl(item, index, token, uuid, ShareKey) {
			let res;
			if (ShareKey) {
				res = await base.post(config.$123pan.api.getShareLink,
					{ "ShareKey": ShareKey, "FileID": item.FileId, "S3keyFlag": item.S3KeyFlag, "Size": item.Size, "Etag": item.Etag },
					{ "Accept": "application/json, text/plain, */*", "Content-Type": "application/json; charset=UTF-8", "Authorization": `Bearer ${token}`, "User-Agent": config.$123pan.api.ua.main, "Sec-Ch-Ua": config.$123pan.api.ua.secCh, "Platform": "web", "Platform_os": config.$123pan.api.ua.os, "App-Version": config.$123pan.api.ua.version, "LoginUuid": uuid || "", "Devicename": "", "Mac-Addr": "" }
				);
			} else {
				res = await base.post(config.$123pan.api.getLink,
					{ "driveId": 0, "etag": item.Etag, "fileId": item.FileId, "s3keyFlag": item.S3KeyFlag, "type": item.Type, "fileName": item.FileName, "size": item.Size },
					{ "Accept": "application/json, text/plain, */*", "Content-Type": "application/json; charset=UTF-8", "Authorization": `Bearer ${token}`, "User-Agent": config.$123pan.api.ua.main, "Sec-Ch-Ua": config.$123pan.api.ua.secCh, "Platform": "web", "Platform_os": config.$123pan.api.ua.os, "App-Version": config.$123pan.api.ua.version, "LoginUuid": uuid || "", "Devicename": "", "Mac-Addr": "" }
				);
			}
			if (res.data?.dispatchList?.length > 0 && res.data?.downloadPath) {
				// 拼接线路前缀与下载路径（默认取第一条线路）
				const prefix = res.data.dispatchList[0].prefix || "";
				let url = `${prefix}${res.data.downloadPath}`;

				// 如果地址中存在需要解码的参数，保留解码逻辑
				try {
					const surl = new URL(url).searchParams.get("params");
					if (surl) url = base.decodeBase(surl);
				} catch { }

				// 如果想要得到最终跳转后的地址
				// url = await base.getFinalUrl(url);

				return { index, downloadUrl: url };
			} else if (res.code) {
				if (res.code == 5112) throw new Error("提示：<br/>请先登录网盘后再获取地址呢~");
				if (res.code == 5113) return { index, downloadUrl: "获取下载地址失败，服务器说：本月免费流量不足，请开通网盘会员~" };
			} else {
				return { index, downloadUrl: `获取下载地址失败，${res.message ? "服务器说：" + res.message + "。" : "刷新后再试试吧~"}` };
			}
		},
		getSelectedList() {
			try {
				const selectedList = [];
				const reactDom = $(`.ant-table-wrapper, .tiled-list, .file-list, .single-file-sharing-container-content, .custom-table-wrapper, [class^="mfy_h-table-module__shell__"]`)[0];
				const reactObj = base.findReact(reactDom);
				const props = reactObj.pendingProps;
				if (props) {
					const fileList = props?.dataSource || props?.loadedFileList || props?.files || [];
					const selectedKey = props?.rowSelection?.selectedRowKeys || [];
					fileList.forEach(val => {
						if (val?.checked === true) {
							selectedList.push(val);
						} else if (selectedKey.includes(val.FileId)) {
							selectedList.push(val);
						}
					});
					if (props?.file?.S3KeyFlag) selectedList.push(props.file);
				}
				return selectedList;
			} catch (e) {
				if (e instanceof Error) throw e;
				throw new Error(e?.message || base.toString(e) || "[123 云盘] 获取已勾选文件列表失败", { cause: e });
			}
		},
		addButton() {
			base.waitForKeyElements(config.$123pan.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<button class="mfy-button upload-button pl-button color-button" style="user-select: text !important;">
					<svg class="icon home-operator-icon-upload" aria-hidden="true"><use xlink:href="#general_download_16_1"></use></svg>
					<span>下载助手</span>
					<ul class="pl-dropdown-menu" style="top:23px">
						<li class="pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
						<li class="pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
						<li class="pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
						<li class="pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
						<li class="pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
						<li class="pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</button>`);
				$button.addClass([...document.querySelector(`.mfy-button.upload-button[class^="mfy_h-button-module"]`)?.classList || []].filter(cls => /^mfy_h-button-module__[A-Za-z0-9_-]+$/.test(cls)).join(' '));
				$button.find("svg").addClass([...document.querySelector(`[class^="icon"]`)?.classList || []].filter(cls => /^icon_[A-Za-z0-9]+$/.test(cls)).join(' '));
				element.prepend(base.toolbar($button));
			});
			base.waitForKeyElements(config.$123pan.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="pl-button color-button" style="user-select: text !important;">
					<svg class="icon" aria-hidden="true" style="color: rgb(255, 255, 255);"><use xlink:href="#general_download_16_1"></use></svg>
					<span>下载助手</span>
					<ul class="pl-dropdown-menu" style="top:19px">
						<li class="pl-button-mode" data-mode="fluxdown"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>FluxDown 下载</span></li>
						<li class="pl-button-mode" data-mode="api"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-downward"/></svg><span>API 下载</span></li>
						<li class="pl-button-mode" data-mode="curl"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-plug"/></svg><span>cURL 下载</span></li>
						<li class="pl-button-mode" data-mode="aria2"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>Aria2 下载</span></li>
						<li class="pl-button-mode" data-mode="bitcomet"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>彗星下载</span></li>
						<li class="pl-button-mode" data-mode="abdm"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-cloud-arrow-down"/></svg><span>ABDM 下载</span></li>
						<li class="pl-button-mode listener-open-setting"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-gear"/></svg><span>助手设置</span></li>
						<li class="pl-button-mode listener-open-beautify"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-palette"/></svg><span>助手美化</span></li>
						<li class="pl-button-mode listener-open-updatelog"><svg class="pl-icon"><use xlink:href="#pl-icon-fa-newspaper"/></svg><span>更新日志</span></li>
					</ul>
				</button>`);
				$button.addClass([...document.querySelector(`button[class*="mfy_h-button-module__primary"]`)?.classList || []].filter(cls => /^mfy_h-button-module__[A-Za-z0-9_-]+$/.test(cls)).join(' '));
				$(".single-file-sharing-container-content").css({ "width": "415px" });
				element.append(base.toolbar($button));
			});
		},
		addInitButton() {
			base.waitForKeyElements(config.$123pan.mount.home, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "home") return;
				const $button = $(`<button class="mfy-button upload-button pl-button-init color-button" style="user-select: text !important;">
					<svg class="icon home-operator-icon-upload" aria-hidden="true"><use xlink:href="#general_download_16_1"></use></svg>
					<span>点我点亮</span>
				</button>`);
				$button.addClass([...document.querySelector(`.mfy-button.upload-button[class^="mfy_h-button-module"]`)?.classList || []].filter(cls => /^mfy_h-button-module__[A-Za-z0-9_-]+$/.test(cls)).join(' '));
				$button.find("svg").addClass([...document.querySelector(`[class^="icon"]`)?.classList || []].filter(cls => /^icon_[A-Za-z0-9]+$/.test(cls)).join(' '));
				$button.click(base.showInitDialog);
				element.prepend($button);
			});
			base.waitForKeyElements(config.$123pan.mount.share, (element) => {
				temp.page = temp.main.detectPage();
				if ($(".pl-button-init").length > 0 || !temp.page || temp.page !== "share") return;
				const $button = $(`<button class="pl-button-init color-button" style="user-select: text !important;">
					<svg class="icon" aria-hidden="true" style="color: rgb(255, 255, 255);"><use xlink:href="#general_download_16_1"></use></svg>
					<span>点我点亮</span>
				</button>`);
				$button.addClass([...document.querySelector(`button[class*="mfy_h-button-module__primary"]`)?.classList || []].filter(cls => /^mfy_h-button-module__[A-Za-z0-9_-]+$/.test(cls)).join(' '));
				$button.click(base.showInitDialog);
				element.append($button);
			});
		},
		detectPage() {
			const path = location.pathname;
			if (/^\/$/.test(path)) return "home";
			if (/^\/(s|123pan)\//.test(path)) return "share";
			return "";
		},
		async initPanLinker() {
			base.registerMenuCommand();
			if (config.base.num === base.getValue("setting_init").code || config.base.license === base.getValue("setting_init").license) {
				this.addButton();
			} else {
				this.addInitButton();
			}
		},
	};

	// 主代码
	const main = {
		async init() {

			// 创建挂载点
			const mountElem = $(`<${mount} class="${mount}" />`);
			temp.mount = mountElem;


			base.waitForKeyElements(`html:not(:has(> .${mount})) head`, (element) => {
				if ($(`.${mount}`).length > 0) return;
				element.after(temp.mount);
			});

			// 判断页面地址，定义主执行
			if (/(pan|yun).baidu.com/.test(location.host)) temp.main = $baidu;
			else if (/openapi.baidu.com\/oauth/.test(location.href)) temp.main = $baiduAuthorize;
			else if (/www.(aliyundrive|alipan).com/.test(location.host)) temp.main = $aliyun;
			else if (/(yun|caiyun).139.com/.test(location.host)) temp.main = $mcloud;
			else if (/cloud.189.cn/.test(location.host)) temp.main = $tcloud;
			else if (/pan.xunlei.com/.test(location.host)) temp.main = $xunlei;
			else if (/www.guangyapan.com/.test(location.host)) temp.main = $guangya;
			else if (/pan.quark.cn/.test(location.host)) temp.main = $quark;
			else if (/drive.uc.cn/.test(location.host)) temp.main = $uc;
			else if (/(www|login|yun|user|share).(123(pan|684|865|952|912).com|123pan.cn)$/.test(location.host)) temp.main = $123pan;

			// 智能默认设置
			base.initDefaultConfig();
			base.applyFluxVisibility();
			// 其他标签页通过油猴修改模式后，切回本页时同步已挂载的按钮。
			window.addEventListener("focus", () => {
				if (base.toolbarOnly !== base.fluxSettings().only) base.applyFluxVisibility();
			});
			// 创建美化样式
			base.addPanLinkerStyle();
			// 创建按钮事件
			base.addPageListener();
			download.addPageListener();
			// 创建提示信息用的隐藏 tip
			base.createTip();

			// 运行主程序
			if ("initPanLinker" in temp.main) temp.main.initPanLinker();
			// 运行绿化程序
			if ("greenerPage" in temp.main) temp.main.greenerPage();

			// 脚本更新后提示消息
			const storedVersion = base.getValue("setting_init").version;
			if (!base.fluxSettings().only && (!storedVersion || base.isNewerVersion(info.version, storedVersion))) {
				base.waitForKeyElements("body:not(.swal2-shown)", async () => {
					await base.showUpdate();
					const list = base.getValue("setting_init");
					list.version = info.version;
					base.setValue("setting_init", list);
					return true;
				}, true);
			}
			// 创建图标
			temp.mount.append(`<svg aria-hidden="true" style="position: absolute; width: 0px; height: 0px; overflow: hidden;" preserveAspectRatio="xMidYMid meet">
				<symbol id="pl-icon-fa-downward" viewBox="0 0 512 512" preserveAspectRatio="xMidYMid meet">
					<path d="M425.199,223.957c-13.303-13.303-34.961-13.303-48.205-0.06l-86.861,85.086V34.133C290.133,15.309,274.824,0,256,0 s-34.133,15.309-34.133,34.133v274.867l-86.801-85.052c-13.312-13.312-34.961-13.312-48.273,0 c-13.312,13.312-13.303,34.97,0,48.273c0.017,0.017,0.034,0.026,0.043,0.043l148.361,146.5c5.726,5.658,13.227,8.482,20.727,8.482 c7.543,0,15.078-2.859,20.787-8.568L425.199,272.23c6.451-6.443,10.001-15.019,10.001-24.132S431.65,230.409,425.199,223.957z"></path>
					<path d="M401.067,443.733H110.933c-18.825,0-34.133,15.309-34.133,34.133S92.109,512,110.933,512h290.133 c18.825,0,34.133-15.309,34.133-34.133S419.883,443.733,401.067,443.733z"></path>
				</symbol>
				<symbol id="pl-icon-fa-plug" viewBox="0 0 384 512" preserveAspectRatio="xMidYMid meet">
					<path d="M96 0C78.3 0 64 14.3 64 32l0 96 64 0 0-96c0-17.7-14.3-32-32-32zM288 0c-17.7 0-32 14.3-32 32l0 96 64 0 0-96c0-17.7-14.3-32-32-32zM32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l0 32c0 77.4 55 142 128 156.8l0 67.2c0 17.7 14.3 32 32 32s32-14.3 32-32l0-67.2C297 398 352 333.4 352 256l0-32c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"></path>
				</symbol>
				<symbol id="pl-icon-fa-cloud-arrow-down" viewBox="0 0 640 512" preserveAspectRatio="xMidYMid meet">
					<path d="M144 480C64.5 480 0 415.5 0 336c0-62.8 40.2-116.2 96.2-135.9c-.1-2.7-.2-5.4-.2-8.1c0-88.4 71.6-160 160-160c59.3 0 111 32.2 138.7 80.2C409.9 102 428.3 96 448 96c53 0 96 43 96 96c0 12.2-2.3 23.8-6.4 34.6C596 238.4 640 290.1 640 352c0 70.7-57.3 128-128 128l-368 0zm79-167l80 80c9.4 9.4 24.6 9.4 33.9 0l80-80c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-39 39L344 184c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 134.1-39-39c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9z"></path>
				</symbol>
				<symbol id="pl-icon-fa-gear" viewBox="0 0 512 512" preserveAspectRatio="xMidYMid meet">
					<path d="M495.9 166.6c3.2 8.7 .5 18.4-6.4 24.6l-43.3 39.4c1.1 8.3 1.7 16.8 1.7 25.4s-.6 17.1-1.7 25.4l43.3 39.4c6.9 6.2 9.6 15.9 6.4 24.6c-4.4 11.9-9.7 23.3-15.8 34.3l-4.7 8.1c-6.6 11-14 21.4-22.1 31.2c-5.9 7.2-15.7 9.6-24.5 6.8l-55.7-17.7c-13.4 10.3-28.2 18.9-44 25.4l-12.5 57.1c-2 9.1-9 16.3-18.2 17.8c-13.8 2.3-28 3.5-42.5 3.5s-28.7-1.2-42.5-3.5c-9.2-1.5-16.2-8.7-18.2-17.8l-12.5-57.1c-15.8-6.5-30.6-15.1-44-25.4L83.1 425.9c-8.8 2.8-18.6 .3-24.5-6.8c-8.1-9.8-15.5-20.2-22.1-31.2l-4.7-8.1c-6.1-11-11.4-22.4-15.8-34.3c-3.2-8.7-.5-18.4 6.4-24.6l43.3-39.4C64.6 273.1 64 264.6 64 256s.6-17.1 1.7-25.4L22.4 191.2c-6.9-6.2-9.6-15.9-6.4-24.6c4.4-11.9 9.7-23.3 15.8-34.3l4.7-8.1c6.6-11 14-21.4 22.1-31.2c5.9-7.2 15.7-9.6 24.5-6.8l55.7 17.7c13.4-10.3 28.2-18.9 44-25.4l12.5-57.1c2-9.1 9-16.3 18.2-17.8C227.3 1.2 241.5 0 256 0s28.7 1.2 42.5 3.5c9.2 1.5 16.2 8.7 18.2 17.8l12.5 57.1c15.8 6.5 30.6 15.1 44 25.4l55.7-17.7c8.8-2.8 18.6-.3 24.5 6.8c8.1 9.8 15.5 20.2 22.1 31.2l4.7 8.1c6.1 11 11.4 22.4 15.8 34.3zM256 336a80 80 0 1 0 0-160 80 80 0 1 0 0 160z"></path>
				</symbol>
				<symbol id="pl-icon-fa-palette" viewBox="0 0 512 512" preserveAspectRatio="xMidYMid meet">
					<path d="M512 256c0 .9 0 1.8 0 2.7c-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48c0 3.4 .4 6.7 1 9.9c2.1 10.2 6.5 20 10.8 29.9c6.1 13.8 12.1 27.5 12.1 42c0 31.8-21.6 60.7-53.4 62c-3.5 .1-7 .2-10.6 .2C114.6 512 0 397.4 0 256S114.6 0 256 0S512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"></path>
				</symbol>
				<symbol id="pl-icon-fa-newspaper" viewBox="0 0 512 512" preserveAspectRatio="xMidYMid meet">
					<path d="M96 96c0-35.3 28.7-64 64-64l288 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L80 480c-44.2 0-80-35.8-80-80L0 128c0-17.7 14.3-32 32-32s32 14.3 32 32l0 272c0 8.8 7.2 16 16 16s16-7.2 16-16L96 96zm64 24l0 80c0 13.3 10.7 24 24 24l112 0c13.3 0 24-10.7 24-24l0-80c0-13.3-10.7-24-24-24L184 96c-13.3 0-24 10.7-24 24zm208-8c0 8.8 7.2 16 16 16l48 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-48 0c-8.8 0-16 7.2-16 16zm0 96c0 8.8 7.2 16 16 16l48 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-48 0c-8.8 0-16 7.2-16 16zM160 304c0 8.8 7.2 16 16 16l256 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-256 0c-8.8 0-16 7.2-16 16zm0 96c0 8.8 7.2 16 16 16l256 0c8.8 0 16-7.2 16-16s-7.2-16-16-16l-256 0c-8.8 0-16 7.2-16 16z"></path>
				</symbol>
				<symbol id="pl-icon-fa-cloud-arrow-up" viewBox="0 0 640 512" preserveAspectRatio="xMidYMid meet">
					<path d="M144 480C64.5 480 0 415.5 0 336c0-62.8 40.2-116.2 96.2-135.9c-.1-2.7-.2-5.4-.2-8.1c0-88.4 71.6-160 160-160c59.3 0 111 32.2 138.7 80.2C409.9 102 428.3 96 448 96c53 0 96 43 96 96c0 12.2-2.3 23.8-6.4 34.6C596 238.4 640 290.1 640 352c0 70.7-57.3 128-128 128l-368 0zm79-217c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l39-39L296 392c0 13.3 10.7 24 24 24s24-10.7 24-24l0-134.1 39 39c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-80-80c-9.4-9.4-24.6-9.4-33.9 0l-80 80z"></path>
				</symbol>
				<symbol id="pl-icon-fa-copy" viewBox="0 0 448 512" preserveAspectRatio="xMidYMid meet">
					<path d="M208 0L332.1 0c12.7 0 24.9 5.1 33.9 14.1l67.9 67.9c9 9 14.1 21.2 14.1 33.9L448 336c0 26.5-21.5 48-48 48l-192 0c-26.5 0-48-21.5-48-48l0-288c0-26.5 21.5-48 48-48zM48 128l80 0 0 64-64 0 0 256 192 0 0-32 64 0 0 48c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 176c0-26.5 21.5-48 48-48z"></path>
				</symbol>
				<symbol id="pl-icon-fa-check" viewBox="0 0 448 512" preserveAspectRatio="xMidYMid meet">
					<path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z"></path>
				</symbol>
				<symbol id="pl-icon-fa-list-check" viewBox="0 0 512 512" preserveAspectRatio="xMidYMid meet">
					<path d="M152.1 38.2c9.9 8.9 10.7 24 1.8 33.9l-72 80c-4.4 4.9-10.6 7.8-17.2 7.9s-12.9-2.4-17.6-7L7 113C-2.3 103.6-2.3 88.4 7 79s24.6-9.4 33.9 0l22.1 22.1 55.1-61.2c8.9-9.9 24-10.7 33.9-1.8zm0 160c9.9 8.9 10.7 24 1.8 33.9l-72 80c-4.4 4.9-10.6 7.8-17.2 7.9s-12.9-2.4-17.6-7L7 273c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l22.1 22.1 55.1-61.2c8.9-9.9 24-10.7 33.9-1.8zM224 96c0-17.7 14.3-32 32-32l224 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32zm0 160c0-17.7 14.3-32 32-32l224 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32zM160 416c0-17.7 14.3-32 32-32l288 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0c-17.7 0-32-14.3-32-32zM48 368a48 48 0 1 1 0 96 48 48 0 1 1 0-96z"></path>
				</symbol>
				<symbol id="pl-icon-fa-x-mark" viewBox="0 0 384 512" preserveAspectRatio="xMidYMid meet">
					<path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"></path>
				</symbol>
				<symbol id="pl-icon-fa-unlock-keyhole" viewBox="0 0 448 512" preserveAspectRatio="xMidYMid meet">
					<path d="M224 64c-44.2 0-80 35.8-80 80l0 48 240 0c35.3 0 64 28.7 64 64l0 192c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 256c0-35.3 28.7-64 64-64l16 0 0-48C80 64.5 144.5 0 224 0c57.5 0 107 33.7 130.1 82.3c7.6 16 .8 35.1-15.2 42.6s-35.1 .8-42.6-15.2C283.4 82.6 255.9 64 224 64zm32 320c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0z"></path>
				</symbol>
				<symbol id="pl-icon-fa-star" viewBox="0 0 576 512" preserveAspectRatio="xMidYMid meet">
					<path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path>
				</symbol>
				<symbol id="pl-icon-fa-drive" viewBox="0 0 640 640" preserveAspectRatio="xMidYMid meet">
					<path d="M160 96C124.7 96 96 124.7 96 160L96 324.1C114.1 311.4 136.2 304 160 304L480 304C503.8 304 525.9 311.4 544 324.1L544 160C544 124.7 515.3 96 480 96L160 96zM544 416C544 380.7 515.3 352 480 352L160 352C124.7 352 96 380.7 96 416L96 480C96 515.3 124.7 544 160 544L480 544C515.3 544 544 515.3 544 480L544 416zM320 448C320 430.3 334.3 416 352 416C369.7 416 384 430.3 384 448C384 465.7 369.7 480 352 480C334.3 480 320 465.7 320 448zM448 416C465.7 416 480 430.3 480 448C480 465.7 465.7 480 448 480C430.3 480 416 465.7 416 448C416 430.3 430.3 416 448 416z"/>
				</symbol>
				<symbol id="pl-icon-fa-link" viewBox="0 0 640 512" preserveAspectRatio="xMidYMid meet">
					<path d="M579.8 267.7c56.5-56.5 56.5-148 0-204.5c-50-50-128.8-56.5-186.3-15.4l-1.6 1.1c-14.4 10.3-17.7 30.3-7.4 44.6s30.3 17.7 44.6 7.4l1.6-1.1c32.1-22.9 76-19.3 103.8 8.6c31.5 31.5 31.5 82.5 0 114L422.3 334.8c-31.5 31.5-82.5 31.5-114 0c-27.9-27.9-31.5-71.8-8.6-103.8l1.1-1.6c10.3-14.4 6.9-34.4-7.4-44.6s-34.4-6.9-44.6 7.4l-1.1 1.6C206.5 251.2 213 330 263 380c56.5 56.5 148 56.5 204.5 0L579.8 267.7zM60.2 244.3c-56.5 56.5-56.5 148 0 204.5c50 50 128.8 56.5 186.3 15.4l1.6-1.1c14.4-10.3 17.7-30.3 7.4-44.6s-30.3-17.7-44.6-7.4l-1.6 1.1c-32.1 22.9-76 19.3-103.8-8.6C74 372 74 321 105.5 289.5L217.7 177.2c31.5-31.5 82.5-31.5 114 0c27.9 27.9 31.5 71.8 8.6 103.9l-1.1 1.6c-10.3 14.4-6.9 34.4 7.4 44.6s34.4 6.9 44.6-7.4l1.1-1.6C433.5 260.8 427 182 377 132c-56.5-56.5-148-56.5-204.5 0L60.2 244.3z"></path>
				</symbol>
				<symbol id="pl-icon-si-tampermonkey" viewBox="0 0 24 24" preserveAspectRatio="xMidYMid meet">
					<path d="M5.955.002C3-.071.275 2.386.043 5.335c-.069 3.32-.011 6.646-.03 9.969.06 1.87-.276 3.873.715 5.573 1.083 2.076 3.456 3.288 5.77 3.105 4.003-.011 8.008.022 12.011-.017 2.953-.156 5.478-2.815 5.482-5.772-.007-4.235.023-8.473-.015-12.708C23.82 2.533 21.16.007 18.205.003c-4.083-.005-8.167 0-12.25-.002zm.447 12.683c2.333-.046 4.506 1.805 4.83 4.116.412 2.287-1.056 4.716-3.274 5.411-2.187.783-4.825-.268-5.874-2.341-1.137-2.039-.52-4.827 1.37-6.197a4.896 4.896 0 012.948-.99zm11.245 0c2.333-.046 4.505 1.805 4.829 4.116.413 2.287-1.056 4.716-3.273 5.411-2.188.783-4.825-.268-5.875-2.341-1.136-2.039-.52-4.827 1.37-6.197a4.896 4.896 0 012.949-.99z"/>
				</symbol>
				<symbol id="pl-icon-firefox-setting" viewBox="0 0 16 16" preserveAspectRatio="xMidYMid meet">
					<path d="m8.628 16-1.25 0a1.632 1.632 0 0 1-1.562-1.177l-.406-1.414a5.939 5.939 0 0 1-.78-.466l-1.448.36a1.632 1.632 0 0 1-1.799-.765l-.625-1.082a1.633 1.633 0 0 1 .229-1.931l1.045-1.101A3.279 3.279 0 0 1 2 8c0-.153.014-.302.032-.45L.999 6.479a1.63 1.63 0 0 1-.238-1.94l.625-1.083a1.636 1.636 0 0 1 1.787-.768l1.477.355c.258-.179.51-.329.761-.452l.406-1.414A1.63 1.63 0 0 1 7.378 0l1.25 0c.714 0 1.354.478 1.559 1.163l.425 1.436c.242.121.484.266.739.444l1.478-.355a1.635 1.635 0 0 1 1.786.768l.625 1.083c.36.625.263 1.422-.237 1.941l-1.035 1.07c.018.148.032.297.032.45 0 .145-.014.285-.031.424l1.045 1.101c.492.519.586 1.312.229 1.931l-.625 1.083a1.63 1.63 0 0 1-1.8.764l-1.447-.36c-.259.182-.51.333-.759.458l-.425 1.437A1.638 1.638 0 0 1 8.628 16zm-4.016-4.341.528.109a4.72 4.72 0 0 0 1.032.615l.359.404.485 1.691c.046.16.194.271.36.271l1.25 0a.37.37 0 0 0 .359-.269l.506-1.707.355-.398c.324-.137.645-.33 1.01-.608l.529-.109 1.731.431a.378.378 0 0 0 .416-.176l.625-1.083a.378.378 0 0 0-.053-.446l-1.25-1.317-.167-.505.022-.174c.021-.127.041-.255.041-.388 0-.149-.021-.293-.042-.437l-.021-.15.171-.513 1.244-1.289a.378.378 0 0 0 .055-.448l-.625-1.082a.38.38 0 0 0-.412-.177l-1.758.422-.521-.108a4.7 4.7 0 0 0-.991-.594l-.356-.398-.506-1.707a.373.373 0 0 0-.36-.269l-1.25 0a.377.377 0 0 0-.36.271l-.486 1.691-.36.405a4.71 4.71 0 0 0-1.013.6l-.521.109-1.757-.422a.383.383 0 0 0-.413.177l-.625 1.083a.375.375 0 0 0 .055.447L3.142 6.9l.171.514-.021.15A2.981 2.981 0 0 0 3.25 8c0 .133.02.261.037.389l.022.174-.167.505-1.25 1.317a.38.38 0 0 0-.053.446l.625 1.083a.38.38 0 0 0 .415.176l1.733-.431z"/><path d="M8 6.25c.965 0 1.75.785 1.75 1.75S8.965 9.75 8 9.75 6.25 8.965 6.25 8 7.035 6.25 8 6.25M8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>
				</symbol>
			</svg>`);
		}
	};

	base.console = Object.fromEntries(Object.entries(console).filter(([, value]) => typeof value === "function").map(([key, value]) => [key, value.bind(console)]));
	main.init();

	// 这是啥？我不到啊
	function idontknow(input) {
		const charArray = input.split("");
		// 这是 Fisher-Yates 洗牌算法的实现
		for (let i = charArray.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[charArray[i], charArray[j]] = [charArray[j], charArray[i]];
		}
		return charArray.join("");
	}
})($ ?? jQuery);
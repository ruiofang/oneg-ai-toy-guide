# ONE-G AI 玩具使用指南

[打开图文教程](https://ruiofang.github.io/oneg-ai-toy-guide/) · [下载刷机包](https://ruiofang.github.io/oneg-ai-toy-guide/#downloads) · [Windows / Linux 表情工具](https://ruiofang.github.io/oneg-ai-toy-guide/#expressions) · [历史固件与配套控制页](https://ruiofang.github.io/oneg-ai-toy-guide/#firmware-history)

适用于 ONE-G S3CAM 4G V2.1 主控（ESP32-S3，16 MB Flash）。从实物接线、首次配网和绑定小智开始，也可直接查阅小车、灯带、按键和表情制作。

[主控原理图 · 分区放大](https://ruiofang.github.io/oneg-ai-toy-guide/schematic.html) · [下载 PNG 原图 · 4698 × 3326](docs/assets/hardware/oneg-v21-schematic.png)

## V2.1.5 · vib1 · 2026-12-30

[下载工具包](https://ruiofang.github.io/oneg-ai-toy-guide/#vib1-tools) · [GitHub 发布页](https://github.com/ruiofang/oneg-ai-toy-guide/releases/tag/one-g-v2.1.5-vib1) · [两板升级图解](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#start) · [核对运行标识](https://ruiofang.github.io/oneg-ai-toy-guide/#running-id) · [蓝牙控制页](https://ruiofang.github.io/oneg-ai-toy-guide/remote.html)

主控 `887167cc` 修复了玩偶舵机配置保存失败的问题。仅使用 IO1 铜箔唤醒或切换表情时只需更新主控。使用震动输出时请另刷 STC `20261229-vib1`。解压后打开「先读我.txt」和 `sensors.html`。

| 下载 | 主控 | STC 扩展板 |
| --- | --- | --- |
| [Windows 10 / 11 x64 · 75.54 MiB](https://github.com/ruiofang/oneg-ai-toy-guide/releases/download/one-g-v2.1.5-vib1/ONE-G-V2.1.5-vib1-Windows-x64-20261230-887167cc.zip) | 双击 `ESP32/ONE-G-USB-Batch.exe` | 在 `STC` 目录打开 `ONE-G-STC-Upgrade.exe` 或 `ONE-G-STC-Debug.exe` |
| [Linux x86_64 · 99.38 MiB](https://github.com/ruiofang/oneg-ai-toy-guide/releases/download/one-g-v2.1.5-vib1/ONE-G-V2.1.5-vib1-Linux-x86_64-20261230-887167cc.tar.gz) | 在 `ESP32` 目录运行 `./ONE-G-USB-Batch`，无需另装 Python | 在 `STC` 目录执行 `./ONE-G-STC-Upgrade` 或 `./ONE-G-STC-Debug`，无需另装 Python |
| [vib1 主控应用 OTA · 3.16 MiB](https://github.com/ruiofang/oneg-ai-toy-guide/releases/download/one-g-v2.1.5-vib1/oneg-v2.1.5-app-20261230-vib1-887167cc.bin) | 已有同布局和资源的 2.1.3 / 2.1.4 / 早期 2.1.5 可用，保留表情 | 扩展板需用上方工具包另刷 |

两个包均附 `OTA/ONE-G-V2.1.5-OTA-887167cc.bin`。只更新兼容主控应用时使用这个文件，见[热点 OTA](https://ruiofang.github.io/oneg-ai-toy-guide/#local-ota)和 [USB 只更新应用](https://ruiofang.github.io/oneg-ai-toy-guide/#usb-app-recovery)。

断电断开 H6 和所有外设，单独用 USB 连接扩展板。正常选 CDC 串口直接升级，无需按 SW1。用「读取设备」核对 STC 版本。完整 USB 烧录主控会覆盖自制表情，请先备份。下载文件可用 [vib1 SHA-256 清单](https://github.com/ruiofang/oneg-ai-toy-guide/releases/download/one-g-v2.1.5-vib1/SHA256SUMS-20261230-vib1-887167cc.txt)核验。

- [IO1 铜箔触摸图解](https://ruiofang.github.io/oneg-ai-toy-guide/#io1-touch)　AI Board V2.1 拔掉 USB 并断开电池后，按[拆件图](docs/assets/vib1/io1-remove.png)只拆蓝框中的 R3、C7。[实物接线](docs/assets/vib1/io1-foil.jpg)只用一根 IO1 信号线接铜箔，另一脚悬空。铜箔不接电源或地。
- [震动反馈](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#vibration)　先把空载的 CH1 设为震动模块，再给主控 IO1 或数字输入选择「震动反馈 → CH1」。默认 200 ms，按住只触发一次。
- [触摸互动](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#touch)可选舵机动作、表情或唤醒小智。[光敏联动](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#light)用 DO 数字输出控制叶片，按[电平对照](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#levels)选择有效电平和触发、恢复角度。
- [灯带调速](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#rgb)支持分别设置渐亮、渐暗和亮灯、灭灯时长。新设灯带默认流动彩虹、亮度 30%，已有设置保留。
- [手机遥控](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#remote)在局域网网页与 BLE 中二选一，配网热点独立可用。默认选网页，未设置过控制码时用 `123456`，已有自定义码继续有效。共享网络请先改码。
- [配件选购](https://ruiofang.github.io/oneg-ai-toy-guide/#parts-reference)对照触摸模块、光敏模块和 [360° 舵机车轮](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#wheel-map)。四线触摸开关的负载输出不能直接接 STC。

## 固件版本与配套控制页

教程的[历史固件](https://ruiofang.github.io/oneg-ai-toy-guide/#firmware-history)按版本号各列出最后一套构建。下载后通过设备配网热点的「固件升级」页，或[状态页](http://192.168.4.1/firmware/status)中的 `running.elf_sha256` 前八位核对应用。

| 版本 | 应用标识 | 配套文件 |
| --- | --- | --- |
| V2.1.5 · vib1 | `887167cc` | [最新工具包及 OTA](https://ruiofang.github.io/oneg-ai-toy-guide/#vib1-tools) · [控制页](https://ruiofang.github.io/oneg-ai-toy-guide/remote.html) |
| V2.1.4 · rgb1 最终版 | `9c433efd` | [刷机包和 OTA](https://ruiofang.github.io/oneg-ai-toy-guide/#rgb1-tools)，[配套控制页](https://ruiofang.github.io/oneg-ai-toy-guide/remote-2.1.4.html) |
| V2.1.3 · 最终版 | `f840fcbd` | [完整包](docs/assets/downloads/ONE-G-V2.1.3-4G-USB-20261215-wifi-fix.zip) · [应用 BIN](docs/assets/downloads/oneg-v2.1.3-4g-app-20261215-wifi-fix.bin) |
| V2.1.2 · 扩展版 | `18de4034` | [完整包](docs/assets/downloads/ONE-G-V2.1-Extension-USB.zip) · [应用 BIN](docs/assets/downloads/oneg-v2.1-extension-app.bin) |

- [小车驾驶](https://ruiofang.github.io/oneg-ai-toy-guide/#car)支持两轮和四轮差速、独立驾驶页与语音定时行驶。先架空车轮，低速核对方向。
- [手机遥控](https://ruiofang.github.io/oneg-ai-toy-guide/#remote)默认使用局域网网页。主控联网后显示 IP 约 15 秒，使用浏览器访问该 IP。若选择蓝牙，请从控制页选择设备并在系统弹窗输入控制码。配网热点独立可用。
- [Ubuntu 蓝牙工具](https://github.com/ruiofang/oneg-ai-toy-guide/releases/download/one-g-v2.1.5-vib1/ONE-G-BLE-Linux-20261230-vib1.tar.gz) 解压后运行 `./ONE-G-BLE`，在本机页面扫描设备并输入控制码。[图解步骤](https://ruiofang.github.io/oneg-ai-toy-guide/#ubuntu-ble)。
- [STC 扩展板升级](https://ruiofang.github.io/oneg-ai-toy-guide/#stc-upgrade)使用工具包内 `STC` 目录下的独立程序。只在使用 Python 源码时才需要执行 `python3 -m pip install hidapi pyserial`。

## ONE-G 猫眼 GIF v1.3.0 · 批量换表情

| 桌面工具下载 | 解压后打开 `ONE-G-GIF` 文件夹 |
| --- | --- |
| [Windows 10 / 11 x64 · ZIP](https://github.com/ruiofang/oneg-ai-toy-guide/releases/download/one-g-gif-v1.3.0/ONE-G-GIF-Windows-x64-v1.3.0-2026-12-29.zip) | 双击 `ONE-G-GIF.exe` |
| [Linux x86_64 · TAR.GZ](https://github.com/ruiofang/oneg-ai-toy-guide/releases/download/one-g-gif-v1.3.0/ONE-G-GIF-Linux-x86_64-v1.3.0-2026-12-29.tar.gz) | 运行 `./ONE-G-GIF`，基于 Ubuntu 22.04 构建 |

[观看表情更换演示（1 分 15 秒）](https://ruiofang.github.io/oneg-ai-toy-guide/#eye-video) · [查看双屏更换前后实拍](https://ruiofang.github.io/oneg-ai-toy-guide/#eye-result)

按电脑系统下载桌面工具，无需安装 Python。解压自己的表情包，点「导入 GIF / PNG」，选好「替换表情」后点「加入清单」。逐项添加并核对，用 USB 连接主控，点「全部写入设备」。视频演示双屏操作，工具包另附单屏三表情示例。

**请保持 USB 连接，耐心等待进度达到 100%。** 视频结束时仍在读取资源。以工具显示「已写入并通过校验」为准，等主控重启后再拔线。

[批量写入图解](https://ruiofang.github.io/oneg-ai-toy-guide/#expressions) · [发布页](https://github.com/ruiofang/oneg-ai-toy-guide/releases/tag/one-g-gif-v1.3.0) · [校验清单](https://github.com/ruiofang/oneg-ai-toy-guide/releases/download/one-g-gif-v1.3.0/SHA256SUMS.txt) · [在线编辑与保存清单](https://ruiofang.github.io/oneg-ai-toy-guide/eye-gif.html) · [Python 轻量版](https://github.com/ruiofang/oneg-ai-toy-guide/releases/download/one-g-gif-v1.3.0/ONE-G-GIF-USB-v1.3.0-2026-12-29.zip) · [历史下载](https://ruiofang.github.io/oneg-ai-toy-guide/#old-expressions)

## 本地打开

离线查阅传感器教程和主控原理图时，请保留工具包内的 `sensors.html`、`schematic.html`、`assets/` 和 `ONE-G-手机遥控.html`。浏览器限制本地蓝牙访问时，请用上方 HTTPS 控制页。

可直接打开 [docs/index.html](docs/index.html)，也可在仓库根目录运行以下命令。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

在浏览器访问 `http://127.0.0.1:8000/`。使用 HTTP 或 HTTPS 可使用浏览器提供的剪贴板功能。验收清单保存在当前浏览器中。

## GitHub Pages 部署

1. 将本工程目录作为一个独立仓库的根目录提交到 GitHub，保留 `docs/remote.html`、`docs/remote-2.1.4.html`、`docs/remote-rgb1.html`、`docs/eye-gif.html`、`docs/index.html`、`docs/sensors.html`、`docs/.nojekyll` 和 `docs/assets/`。
2. 在仓库打开 **Settings → Pages**，设置 **Source → Deploy from a branch**。
3. 选择实际发布分支（例如 `main`）和 **/docs**，点击 **Save**。
4. Pages 部署完成后，打开设置页展示的网址。项目站点常见格式为 `https://<账号>.github.io/<仓库名>/`。检查首页、章节跳转、图片和手机排版。

页面资源使用相对路径。全站由 HTML、CSS、JavaScript 和本地图片、视频组成，直接使用 `docs/` 发布。

[GitHub Pages 发布源说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 发布文件与校验

V2.1.5 对应 [ONE-G 固件 2.1.5 分支](https://github.com/ruiofang/oneg-xiaozhi-esp32-2.1/tree/2.1.5)。vib1 的 Windows 和 Linux 完整刷机包均包含以下五段。

| 分区 | 写入地址 |
| --- | --- |
| Bootloader | `0x000000` |
| 分区表 | `0x008000` |
| 初始 OTA 数据 | `0x00d000` |
| 应用 | `0x020000` |
| [配套资源](docs/assets/downloads/oneg-v2.1-extension-assets.bin) | `0x680000` |

发布文件使用带版本和日期的文件名，历史链接指向原包。校验清单记录文件 SHA-256，运行标识取自应用描述中的 ELF SHA-256。从发布页下载 Windows 工具包、Linux 工具包、Ubuntu 蓝牙工具、主控应用 BIN 和校验清单后，可在下载目录核对全部文件。

```sh
sha256sum -c SHA256SUMS-20261230-vib1-887167cc.txt
```

<details>
<summary>历史文件校验值 · 表情工具、V2.1.4 最终版、V2.1.3 最终版、V2.1.2 扩展版</summary>

已按 V2.1.x 版本号归档。[V2.1.4 rgb1 校验清单](docs/assets/downloads/SHA256SUMS-20261229-rgb1-9c433efd.txt)。V2.1.3 保留配网热点修复版，V2.1.2 保留扩展版。请先[核对版本和回退条件](https://ruiofang.github.io/oneg-ai-toy-guide/#firmware-history)。

旧表情桌面工具见 [ONE-G GIF v1.1.0](https://github.com/ruiofang/oneg-ai-toy-guide/releases/tag/one-g-gif-v1.1.0) 与 [2026-12-13 版本](https://github.com/ruiofang/oneg-ai-toy-guide/releases/tag/gif-tools-2026.12.13)。

| 文件 | SHA-256 |
| --- | --- |
| `ONE-G-GIF-Linux-x86_64-v1.1.0-2026-12-14.tar.gz` | `869f791888f17256f475d8067745889e7b526ea41e140eb9be431d5186a34b89` |
| `ONE-G-GIF-USB-v1.1.0-2026-12-14.zip` | `6c35e503d1532a8d263f20ba817e0f60ccd43536413db471c62fa1a6f24f7e95` |
| `ONE-G-GIF-Windows-x64-v1.1.0-2026-12-14.zip` | `cd85d385b2a63129192f51fb79bd4e485d02b5fc11f49a77cbc5a15f0cc781a6` |
| `ruio-eye-gif-usb.zip` | `e4b153266cc158b0d2c9caec00d33148975763a31bf6e51424459ab836cd797a` |
| `ruio-eye-gif-windows-x64.zip` | `5897fb8d92867808ec4ff33576b8ca6e2954c1d9b811e852f9117733bbbeb2ad` |
| `ruio-eye-gif-linux-x86_64.tar.gz` | `40b676c7fef7a213a0b1a8b0fa8a824e9d1a7a6d4ddb519af2ba09fb3ebbaf1b` |
| `ONE-G-V2.1.3-4G-USB-20261215-wifi-fix.zip` | `b9344060061427adff4936f2538636eadd030320858d74171025fb69032b0084` |
| `oneg-v2.1.3-4g-app-20261215-wifi-fix.bin` | `c1b9037db608dffdff06721452c5fb5aa7754bcfabb6fcf32e01ed65eda70402` |
| `ONE-G-V2.1-Extension-USB.zip` | `75a73951b322e088f652cc18eab14acbde81fe2b2b25275b3771e92ba977387d` |
| `oneg-v2.1-extension-app.bin` | `b027bdcfb26fa71941f45ff022e5519554a2b4e64c9f54e23677c26c7b69d70e` |

</details>

## 开发者专区

指南的 [ESP-IDF 开发环境与官方教程](docs/index.html#esp-idf) 汇总了乐鑫 ESP32-S3 的 Windows、Linux 和 macOS 安装入口，并提供 ONE-G 编译和烧录示例。入门使用 ESP-IDF 5.5 系列。ONE-G 项目使用 v5.5.2 开发测试，首次安装可按 [乐鑫 ESP32-S3 官方快速入门](https://docs.espressif.com/projects/esp-idf/zh_CN/v5.5.2/esp32s3/get-started/index.html) 选择这一版。

文末的 [开发者专区](docs/index.html#developer) 提供一份可直接复制的 [ESP-IDF 入门提示词](docs/index.html#ai-firmware)，引导 AI 在本机获取 `oneg-xiaozhi-esp32-2.1` 的 `2.1.5` 分支、安装或复用 ESP-IDF 5.5 系列开发环境并编译第一份固件。

## 4G 与屏幕扩展

[硬件设置](https://ruiofang.github.io/oneg-ai-toy-guide/#extension-modules)可选择四种屏幕配置、旋转角度和单双屏布局。UART1 由 ML307 4G 模组或 STC 扩展板择一使用。要运行小车、灯带、按键和手机遥控，请选「舵机扩展板（Wi-Fi 联网）」。

## 3D 模型与外壳设计

教程的 [3D 模型下载栏](docs/index.html#enclosure)提供 ONE-G 主控板 V2.1 和舵机扩展板 V1.0 的 STEP 模型。原始文件位于 `sucai/3D文件/`，下载包保留原始 STEP 文件名和内容。

| 组件下载包 | SHA-256 |
| --- | --- |
| [ONE-G-AI-Board-V2.1-STEP.zip](docs/assets/downloads/models/ONE-G-AI-Board-V2.1-STEP.zip) | `257fc1b38f9f8ad1d164d166d7f463d2579bf98eede36e6d945ffdc4aeefe62e` |
| [ONE-G-Servo-Board-V1.0-STEP.zip](docs/assets/downloads/models/ONE-G-Servo-Board-V1.0-STEP.zip) | `2c25c46e8b55ab86c3812d5ac61d763e973f8cabb58b8ed1cd1bdb3d6ffcc83d` |

新增组件时，将 STEP 原件放到 `sucai/3D文件/`，按组件和硬件版本单独打包。小型 ZIP 放到 `docs/assets/downloads/models/`，适合通过 GitHub Release 分发的大型模型可在卡片里使用 Release 下载地址。在 `docs/index.html` 的 `#enclosure` 下载栏追加卡片，标明组件、版本、格式和下载大小，同时更新上表。核对下载包可解压、STEP 可导入且长度单位和实物一致。

## 内容来源与更新

- ONE-G 板级按键、摄像头、OTA 和舵机说明来自 `oneg-xiaozhi-esp32-2.1` 的源码、`sdkconfig`、板级 README 和 STC 子工程。工具启动命令以 `DIY_TOOL` 各交付包内的 README 为准。
- 标志、主画面表情、猫眼静帧和舵机板图取自 ONE-G 项目。配网、OTA、玩偶舵机、小车和遥控截图由 V2.1 固件的 `main/boards/one-g-s3cam-4g-v2.1/wifi_configuration.html` 及配套遥控页面渲染，使用示例数据。小智控制台登录后的页面可能调整。
- 控制板正反面板图和两张 VS Code SDK 配置截图为本次提供的图片，原图保存于 `docs/assets/`。教程中点击图片可查看原尺寸。
- 实物接线、设备码照片和八段操作视频来自 `sucai/`。表情更换演示取自 `sucai/mp4/表情更换.mp4`，公开副本遮挡了 USB 设备编号。更换前后照片保存在 `docs/assets/eye-v130/`。网页照片和系统连接图在 `docs/assets/hardware/`，MP4 和封面在 `docs/assets/video/`。网页示例遮挡实际设备码，设备码提示视频为无声副本，配网视频省略密码输入。投稿原素材保存在交付目录。替换视频时，同时核对封面、时长和尺寸。
- 修改设备步骤前，优先检查实际交付固件的板型、屏幕、音频、UART1 和唤醒词配置。出厂设备、DIY 全量包及同版本号的新应用 BIN 可能使用不同构建。

[小智官方网站](https://xiaozhi.me/home/zh/) · [小智控制台](https://xiaozhi.me/console/agents) · [官方配网文档](https://docs.xiaozhi.me/zh/getting-started/wifi-and-binding.html)

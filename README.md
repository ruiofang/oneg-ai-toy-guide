# ONE-G AI 玩具使用指南

[打开图文教程](https://ruiofang.github.io/oneg-ai-toy-guide/) · [下载刷机包](https://ruiofang.github.io/oneg-ai-toy-guide/#downloads) · [历史固件与还原](https://ruiofang.github.io/oneg-ai-toy-guide/#firmware-history)

适用于 ONE-G S3CAM 4G V2.1 主控（ESP32-S3，16 MB Flash）。从实物接线、首次配网和绑定小智开始，也可直接查阅小车、灯带、按键和表情制作。

## V2.1.4 · rgb1 测试版 · 2026-12-29

[下载工具包](https://ruiofang.github.io/oneg-ai-toy-guide/#rgb1-tools) · [两板升级图解](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#start) · [核对运行标识](https://ruiofang.github.io/oneg-ai-toy-guide/#running-id) · [rgb1 蓝牙控制页](https://ruiofang.github.io/oneg-ai-toy-guide/remote-rgb1.html)

主控 `1b8f2d9a` 配套 STC `20261229-rgb1`。两块板分开升级，主控仍显示 V2.1.4。按电脑系统选一个包，解压后打开「先读我.txt」和 `sensors.html`。程序已做离线校验，实机请按包内「实测清单.md」核对。

| 下载 | 主控 | STC 扩展板 |
| --- | --- | --- |
| [Windows 10 / 11 x64 · 71.61 MiB](docs/assets/downloads/ONE-G-V2.1.4-rgb1-Windows-x64-20261229.zip) | 双击 `ESP32/ONE-G-USB-Batch.exe` | 在 `STC` 目录打开 `ONE-G-STC-Upgrade.exe` 或 `ONE-G-STC-Debug.exe` |
| [Linux x86_64 · 64.22 MiB](docs/assets/downloads/ONE-G-V2.1.4-rgb1-Linux-x86_64-20261229.tar.gz) | 在 `ESP32` 下安装 Python 依赖，运行 `bash start.sh` | 在 `STC` 目录执行 `./ONE-G-STC-Upgrade` 或 `./ONE-G-STC-Debug`，无需另装 Python |
| [rgb1 主控应用 OTA · 3.14 MiB](docs/assets/downloads/oneg-v2.1.4-app-20261229-rgb1.bin) | 已有同布局和资源的 2.1.3 / 2.1.4 可用，保留表情 | 扩展板需用上方工具包另刷 |

断电断开 H6 和所有外设，单独用 USB 连接扩展板。正常选 CDC 串口直接升级，无需按 SW1。用「读取设备」核对 STC 版本。完整 USB 烧录主控会覆盖自制表情，请先备份。下载文件可用 [rgb1 SHA-256 清单](docs/assets/downloads/SHA256SUMS-20261229-rgb1.txt)核验。

- [触摸互动](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#touch)可选舵机动作、表情或唤醒小智。[光敏联动](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#light)用 DO 数字输出控制叶片，按[电平对照](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#levels)选择有效电平和触发、恢复角度。
- [灯带调速](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#rgb)支持分别设置渐亮、渐暗和亮灯、灭灯时长。新设灯带默认流动彩虹、亮度 30%，已有设置保留。
- [手机遥控](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#remote)在局域网网页与 BLE 中二选一，配网热点独立可用。默认选网页，未设置过控制码时用 `123456`，已有自定义码继续有效。共享网络请先改码。
- [配件选购](https://ruiofang.github.io/oneg-ai-toy-guide/#parts-reference)对照触摸模块、光敏模块和 [360° 舵机车轮](https://ruiofang.github.io/oneg-ai-toy-guide/sensors.html#wheel-map)。四线触摸开关的负载输出不能直接接 STC。

## V2.1.4 · car3 正式版 · 2026-12-28

| 用途 | 文件 | 操作 |
| --- | --- | --- |
| Windows 10 / 11 x64 | [完整刷机包](docs/assets/downloads/ONE-G-USB-Batch-Windows-v2.1.4-20261228.zip) | 完整解压，双击 ONE-G-USB-Batch.exe |
| Linux | [完整刷机包](docs/assets/downloads/ONE-G-USB-Batch-Linux-v2.1.4-20261229.zip) | 在解压目录运行 `bash start.sh`，安装依赖见包内说明 |
| 已有 2.1.3 / 2.1.4 同布局和资源 | [应用 BIN](docs/assets/downloads/oneg-v2.1.4-app-20261228-car-ip.bin) | 通过配网热点做应用 OTA，保留表情与设置 |
| Linux x86_64 只升级扩展板 | [单文件升级器](docs/assets/downloads/ONE-G-STC-Upgrade-Linux-x86_64-20261229-car3.tar.gz) | 解压后运行 `./ONE-G-STC-Upgrade`，无需安装 Python |
| STC32G12K128 扩展板 | [升级与调试工具](docs/assets/downloads/ONE-G-STC-Tools-20261229-car3.zip) | 含 Windows 和 Linux 升级器、USB 调试工具、HEX 和协议 |
| 已有独立烧录工具 | [USB 完整固件](docs/assets/downloads/ONE-G-V2.1.4-USB-20261228-car-ip.zip) | 解压后使用 `build` 目录 |
| 自定义表情 | [轻量 USB 工具 v1.2.1](docs/assets/downloads/ONE-G-GIF-USB-v1.2.1-2026-12-28.zip) | 运行 `eye_gif_usb.py`，用终端提示的本机地址写入 |

两个系统刷机包默认选好完整固件，选中目标主控后点「烧录所选」。空白板或从 2.1.2 原出厂版首次升级请使用完整包。完整烧录会写入配套资源，先备份自定义表情。两包的 STC 子目录均带扩展板升级程序，主控和扩展板分开刷。

2026-12-29 更新了 [Linux 扩展板升级工具和操作说明](https://ruiofang.github.io/oneg-ai-toy-guide/#stc-upgrade)，主控固件和 STC 固件保持不变。Linux x86_64 升级器内置 `20261228-car3`、HID 和串口库，在 Ubuntu 22.04 测试。解压后若缺少执行权限，先运行 `chmod +x ONE-G-STC-Upgrade`。用 `./ONE-G-STC-Upgrade --check` 离线自检，用「读取设备」核对运行版本。按[扩展板 USB 连接实拍图](docs/assets/v214/stc-usb-cdc.jpg)只接数据线，选择 CDC 串口，核对设备后点「开始升级」，正常无需按 SW1。旧程序回复 `unknown_command` 表示不支持查版本，仍可先尝试 CDC 升级。

选择运行 Python 脚本时需要自行安装依赖。在 Conda 或虚拟环境执行 `python3 -m pip install hidapi pyserial`。Ubuntu 的 `python3-hid` 和 `python3-serial` 通过 apt 安装，供 `/usr/bin/python3` 使用。

[固件操作](https://ruiofang.github.io/oneg-ai-toy-guide/#flash) · [构建核对](https://ruiofang.github.io/oneg-ai-toy-guide/#running-id) · [SHA-256 清单](docs/assets/downloads/SHA256SUMS-20261229.txt)

主控运行版本为 `2.1.4`，运行标识 `b41438cc`。OTA 上传完成后等待设备校验，点「重启应用更新」，首次启动联网后重新进入配网热点。在[状态页](http://192.168.4.1/firmware/status)的 `running.elf_sha256` 核对前八位。

- [小车模式](https://ruiofang.github.io/oneg-ai-toy-guide/#car)支持左右差速、两驱和四驱自由分配、独立驾驶页及小智定时行驶。首次试车请架空车轮，低速校准。
- [手机遥控](https://ruiofang.github.io/oneg-ai-toy-guide/#remote)默认选局域网网页，与 [BLE 控制页](https://ruiofang.github.io/oneg-ai-toy-guide/remote.html)二选一。设置六位控制码后才启动遥控。配网热点独立运行，主控常规 Wi-Fi 联网后显示 IP 约 15 秒。
- [灯带与按键](https://ruiofang.github.io/oneg-ai-toy-guide/#lights-input)支持每路 1～60 颗 WS2812，提供常亮、流动彩虹、呼吸灯和 IO 输入读数。接口切换请先断电拔下外设，空载配置并重启，再断电接线。
- [在线表情编辑器](https://ruiofang.github.io/oneg-ai-toy-guide/eye-gif.html)支持 GIF / PNG、横屏正立和缩放留边。网页可制作和导出，USB 写入请启动轻量工具。

## 本地打开

离线查阅传感器教程时，请保留工具包内的 `sensors.html`、`assets/` 和 `ONE-G-手机遥控.html`。浏览器限制本地蓝牙访问时，请用上方 HTTPS 控制页。

可直接打开 [docs/index.html](docs/index.html)，也可在仓库根目录运行以下命令。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

在浏览器访问 `http://127.0.0.1:8000/`。使用 HTTP 或 HTTPS 可使用浏览器提供的剪贴板功能。验收清单保存在当前浏览器中。

## GitHub Pages 部署

1. 将本工程目录作为一个独立仓库的根目录提交到 GitHub，保留 `docs/remote.html`、`docs/remote-rgb1.html`、`docs/eye-gif.html`、`docs/index.html`、`docs/sensors.html`、`docs/.nojekyll` 和 `docs/assets/`。
2. 在仓库打开 **Settings → Pages**，设置 **Source → Deploy from a branch**。
3. 选择实际发布分支（例如 `main`）和 **/docs**，点击 **Save**。
4. Pages 部署完成后，打开设置页展示的网址。项目站点常见格式为 `https://<账号>.github.io/<仓库名>/`。检查首页、章节跳转、图片和手机排版。

页面资源使用相对路径。全站由 HTML、CSS、JavaScript 和本地图片、视频组成，直接使用 `docs/` 发布。

[GitHub Pages 发布源说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 发布文件与校验

V2.1.4 对应 [ONE-G 固件 2.1.4 分支](https://github.com/ruiofang/oneg-xiaozhi-esp32-2.1/tree/2.1.4)。car3 正式版对应提交 `7068d89`。两版的完整刷机包均包含以下五段。

| 分区 | 写入地址 |
| --- | --- |
| Bootloader | `0x000000` |
| 分区表 | `0x008000` |
| 初始 OTA 数据 | `0x00d000` |
| 应用 | `0x020000` |
| [配套资源](docs/assets/downloads/oneg-v2.1-extension-assets.bin) | `0x680000` |

发布文件使用带版本和日期的文件名，历史链接指向原包。校验清单记录文件 SHA-256，运行标识取自应用描述中的 ELF SHA-256。可在仓库根目录检查本次交付。

```sh
(cd docs/assets/downloads && sha256sum -c SHA256SUMS-20261229.txt)
(cd docs/assets/downloads && sha256sum -c SHA256SUMS-20261229-rgb1.txt)
```

<details>
<summary>历史下载与文件校验值 · 旧版工具、2.1.3 最终版、2.1.2</summary>

2026-12-28 初版 [Linux V2.1.4 刷机包](docs/assets/downloads/ONE-G-USB-Batch-Linux-v2.1.4-20261228.zip)、[STC 工具包](docs/assets/downloads/ONE-G-STC-Tools-20261228-car3.zip) 和 [原校验清单](docs/assets/downloads/SHA256SUMS-20261228.txt)。

2.1.3 保留 2026-12-15 配网热点修复版，运行标识 `f840fcbd`。提供 [完整包](docs/assets/downloads/ONE-G-V2.1.3-4G-USB-20261215-wifi-fix.zip) 与 [应用 BIN](docs/assets/downloads/oneg-v2.1.3-4g-app-20261215-wifi-fix.bin)。2.1.2 原出厂版运行标识为 `26ad95b2`。[查看还原步骤](https://ruiofang.github.io/oneg-ai-toy-guide/#firmware-rollback)

旧表情桌面工具见 [ONE-G GIF v1.1.0](https://github.com/ruiofang/oneg-ai-toy-guide/releases/tag/one-g-gif-v1.1.0) 与 [2026-12-13 版本](https://github.com/ruiofang/oneg-ai-toy-guide/releases/tag/gif-tools-2026.12.13)。

| 文件 | SHA-256 |
| --- | --- |
| `ONE-G-USB-Batch-Windows.zip` | `71f84239b1d5b1a91fbdd6bee5eb8da06bba478a9575372e8c5e2dc3fefc810a` |
| `ONE-G-USB-Batch-Linux-v2.1.2.zip` | `1ebe257df0a2ef8c8066b6718f082dc2f51329d69b8148a1ecbb3838a8a411de` |
| `ruio-s3cam-v2.1-usb-batch-v2.1.2.zip` | `9f5d1a3ff052f9ee72252a46b7117a8a364f14249cdcf882b3a39c1505e1be18` |
| `xiaozhi-v2.1.2.bin` | `29fb66042ca07797fe010a43a4bee7b7d5a770078c380758a01675cb7f73e067` |
| `ONE-G-GIF-Linux-x86_64-v1.1.0-2026-12-14.tar.gz` | `869f791888f17256f475d8067745889e7b526ea41e140eb9be431d5186a34b89` |
| `ONE-G-GIF-USB-v1.1.0-2026-12-14.zip` | `6c35e503d1532a8d263f20ba817e0f60ccd43536413db471c62fa1a6f24f7e95` |
| `ONE-G-GIF-Windows-x64-v1.1.0-2026-12-14.zip` | `cd85d385b2a63129192f51fb79bd4e485d02b5fc11f49a77cbc5a15f0cc781a6` |
| `ruio-eye-gif-usb.zip` | `e4b153266cc158b0d2c9caec00d33148975763a31bf6e51424459ab836cd797a` |
| `ruio-eye-gif-windows-x64.zip` | `5897fb8d92867808ec4ff33576b8ca6e2954c1d9b811e852f9117733bbbeb2ad` |
| `ruio-eye-gif-linux-x86_64.tar.gz` | `40b676c7fef7a213a0b1a8b0fa8a824e9d1a7a6d4ddb519af2ba09fb3ebbaf1b` |
| `ONE-G-V2.1.3-4G-USB-20261215-wifi-fix.zip` | `b9344060061427adff4936f2538636eadd030320858d74171025fb69032b0084` |
| `oneg-v2.1.3-4g-app-20261215-wifi-fix.bin` | `c1b9037db608dffdff06721452c5fb5aa7754bcfabb6fcf32e01ed65eda70402` |
| `ONE-G-V2.1.2-Original-USB.zip` | `8e9665511750665829d2ca5dff03e096aa7f0e6d07341090cc8e2dd534fc236e` |
| `oneg-v2.1.2-original-app.bin` | `ccd727a4fffd618808b194a30e1dbe6939f4530724d57b2e39c700cc8d9316cc` |
| `oneg-v2.1.2-original-assets.bin` | `8d90fdab59de15a58c03975f924ff87243701954e59b61faa0e63ccd0f085b80` |
| `ONE-G-V2.1-Extension-USB.zip` | `75a73951b322e088f652cc18eab14acbde81fe2b2b25275b3771e92ba977387d` |
| `oneg-v2.1-extension-app.bin` | `b027bdcfb26fa71941f45ff022e5519554a2b4e64c9f54e23677c26c7b69d70e` |

</details>

## 开发者专区

指南的 [ESP-IDF 开发环境与官方教程](docs/index.html#esp-idf) 汇总了乐鑫 ESP32-S3 的 Windows、Linux 和 macOS 安装入口，并提供 ONE-G 编译和烧录示例。入门使用 ESP-IDF 5.5 系列。ONE-G 项目使用 v5.5.2 开发测试，首次安装可按 [乐鑫 ESP32-S3 官方快速入门](https://docs.espressif.com/projects/esp-idf/zh_CN/v5.5.2/esp32s3/get-started/index.html) 选择这一版。

文末的 [开发者专区](docs/index.html#developer) 提供一份可直接复制的 [ESP-IDF 入门提示词](docs/index.html#ai-firmware)，引导 AI 在本机获取 `oneg-xiaozhi-esp32-2.1` 的 `2.1.4` 分支、安装或复用 ESP-IDF 5.5 系列开发环境并编译第一份固件。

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
- 实物接线、设备码照片和七段操作视频来自 `sucai/`。网页照片和系统连接图在 `docs/assets/hardware/`，MP4 和封面在 `docs/assets/video/`。网页示例遮挡实际设备码，设备码提示视频为无声副本，配网视频省略密码输入。投稿原素材保存在交付目录。替换视频时，同时核对封面、时长和尺寸。
- 修改设备步骤前，优先检查实际交付固件的板型、屏幕、音频、UART1 和唤醒词配置。出厂设备、DIY 全量包及同版本号的新应用 BIN 可能使用不同构建。

[小智官方网站](https://xiaozhi.me/home/zh/) · [小智控制台](https://xiaozhi.me/console/agents) · [官方配网文档](https://docs.xiaozhi.me/zh/getting-started/wifi-and-binding.html)

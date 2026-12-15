# ONE-G AI 玩具使用指南

面向 ONE-G ESP32-S3CAM 4G V2.1 玩具和控制板的中文图文教程。首页按「已装好」「空白板」「已经能对话」提供三个入口，覆盖实物接线、设备热点配网、小智账号与设备绑定、USB 烧录、本地 OTA 和玩偶舵机网页配置。独立的[换表情章节](docs/index.html#expressions)说明如何用工具通过 USB 写入，以及如何替换源码资源后重新构建、烧录。系统连接图见文末扩展知识。

## 本地打开

直接打开 [docs/index.html](docs/index.html)，或在本目录运行：

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

在浏览器访问 `http://127.0.0.1:8000/`。使用 HTTP 或 HTTPS 可使用浏览器提供的剪贴板功能。验收清单保存在当前浏览器中。

## GitHub Pages 部署

1. 将本工程目录作为一个独立仓库的根目录提交到 GitHub，保留 `docs/index.html`、`docs/.nojekyll` 和 `docs/assets/`。
2. 在仓库打开 **Settings → Pages**，设置 **Source → Deploy from a branch**。
3. 选择实际发布分支（例如 `main`）和 **/docs**，点击 **Save**。
4. Pages 部署完成后，打开设置页展示的网址。项目站点常见格式为 `https://<账号>.github.io/<仓库名>/`。检查首页、章节跳转、图片和手机排版。

页面资源使用相对路径。全站由 HTML、CSS、JavaScript 和本地图片、视频组成，直接使用 `docs/` 发布。

[GitHub Pages 发布源说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 交付文件与发布资产

固件、扩展板程序和源码版 DIY 工具见 [ONE-G 配套代码仓库](https://github.com/ruiofang/oneg-xiaozhi-esp32-2.1)。如需在本机取得副本：

```sh
git clone --branch main https://github.com/ruiofang/oneg-xiaozhi-esp32-2.1.git
```

Windows 出厂烧录包取自 `sucai/ONE-G-USB-Batch-Windows.zip`，教程下载地址指向 `docs/assets/downloads/` 中的同名副本。适用 Windows 10 / 11 x64。解压后运行 `ONE-G-USB-Batch.exe`，使用默认的 ONE-G V2.1 完整固件烧录空白板。

当前 Linux 出厂烧录包使用 ONE-G 烧录脚本，内置固件与 Windows 出厂包匹配。旧 RUIO Linux 烧录包单列为维护用途。ONE-G 应用 BIN 取自固件工程的 `releases/ota/`，随轻量 GIF 工具放于 `docs/assets/downloads/`。

表情工具默认使用出厂 160×160，可切换 240×240 圆屏或方屏，也可选择 240×320 竖屏。

新版 ONE-G GIF 工具 [v1.1.0（2026-12-14）](https://github.com/ruiofang/oneg-ai-toy-guide/releases/tag/one-g-gif-v1.1.0) 支持屏幕旋转、整套资源备份和烧写。适用 ONE-G V2.1 的 2.1.2 原出厂版和 2.1.3 兼容版。[旧版桌面包](https://github.com/ruiofang/oneg-ai-toy-guide/releases/tag/gif-tools-2026.12.13)留作历史版本。

以下校验值对应撰写教程时核对的文件。重新打包后需要更新校验值。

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


## 开发者专区

指南的 [ESP-IDF 开发环境与官方教程](docs/index.html#esp-idf) 汇总了乐鑫 ESP32-S3 的 Windows、Linux 和 macOS 安装入口，并提供 ONE-G 编译和烧录示例。入门使用 ESP-IDF 5.5 系列。ONE-G 项目使用 v5.5.2 开发测试，首次安装可按 [乐鑫 ESP32-S3 官方快速入门](https://docs.espressif.com/projects/esp-idf/zh_CN/v5.5.2/esp32s3/get-started/index.html) 选择这一版。

文末的 [开发者专区](docs/index.html#developer) 提供一份可直接复制的 [ESP-IDF 入门提示词](docs/index.html#ai-firmware)，引导 AI 在本机获取 `oneg-xiaozhi-esp32-2.1` 的 `main` 分支、安装或复用 ESP-IDF 5.5 系列开发环境并编译第一份固件。

## 4G 与屏幕扩展

[扩展固件下载与还原](docs/index.html#extension-firmware)提供应用 BIN、资源 BIN 和可用于 USB 完整烧录的 ZIP。需要通过网页切换 4G 模组或屏幕时，选择 ONE-G 固件仓库的 `2.1.3` 分支，或下载同版本的 4G 与屏幕兼容固件。当前下载使用 2026-12-15 的 2.1.3 配网热点修复构建，运行标识 `f840fcbd`。应用 BIN 约 3.00 MiB，USB 完整包约 6.39 MiB。冷启动进入配网时先等待 800 ms 再初始化 Wi-Fi。若一直没有设备接入，热点约 25 秒后尝试换一次信道。新增热点配置与发射功率回读、异常恢复和 `OneG-AP` 诊断日志。保留 GC9D01 旋转重影和 ST7789 方屏开机清屏修复。设备配网页的「硬件设置」支持 0°、90°、180°、270° 和固件默认方向。兼容版共用 `oneg-v2.1-extension-assets.bin`，含单双屏两套猫眼。原出厂 2.1.2 版使用本仓库 `ONE-G-USB-Batch-Linux-v2.1.2.zip` 中配对的应用和资源，其应用与 Windows 出厂包一致。

ZIP 解压后在烧录工具中选择 `build` 目录。应用和资源的地址分别是 `0x20000` 和 `0x680000`。初次安装扩展版和[降级还原原出厂版](docs/index.html#firmware-rollback)时使用对应的完整 USB 包。

| 文件 | SHA-256 |
| --- | --- |
| `ONE-G-V2.1.3-4G-USB-20261215-wifi-fix.zip` | `b9344060061427adff4936f2538636eadd030320858d74171025fb69032b0084` |
| `oneg-v2.1.3-4g-app-20261215-wifi-fix.bin` | `c1b9037db608dffdff06721452c5fb5aa7754bcfabb6fcf32e01ed65eda70402` |
| `ONE-G-V2.1.3-4G-USB-20261214-lcd-fix.zip` | `b60c2691044f0af062a5f35c6cbd63c52959348bcc15b4a4047210728c3ae3bc` |
| `oneg-v2.1.3-4g-app-20261214-lcd-fix.bin` | `78721fa89df9f0eb35c9cc39ed9bfe6221a66411e6fe595a6c38581351bb51ba` |
| `ONE-G-V2.1.3-4G-USB-20261214-rotation.zip` | `1cfac3d0f0f51556facdc9e1a598f36accae137165c4fb2a3345dd6cd2690874` |
| `oneg-v2.1.3-4g-app-20261214-rotation.bin` | `46dfc5c046a131bb706cda65aabb32f5eaef2f822389a3e06c2f5e529a27e70d` |
| `ONE-G-V2.1.3-4G-USB-20261214.zip` | `e30cfeea59a618507c51d3fe7a04951af8db34bb076231ccbac4bd70e409d06c` |
| `oneg-v2.1.3-4g-app-20261214.bin` | `d19fddec81d0400749d0e9eded9e052d878c5304eae4ca2047a7fec20b8886f6` |
| `ONE-G-V2.1.3-4G-USB.zip` | `c28bef3c5f72e9547fb24823767ecf4a2cb5088aaf84cdb459350f8bc1711d27` |
| `oneg-v2.1.3-4g-app.bin` | `a0faf493cd96eb1a21ceceecdfcd2d749b0281d8053cd53a07b921af4ab54baa` |
| `oneg-v2.1-extension-assets.bin` | `15fe95bd6ad120297d21e1604e2722fc523ef6a567516c3f27a2dcdeb50292f0` |
| `ONE-G-V2.1.2-Original-USB.zip` | `8e9665511750665829d2ca5dff03e096aa7f0e6d07341090cc8e2dd534fc236e` |
| `oneg-v2.1.2-original-app.bin` | `ccd727a4fffd618808b194a30e1dbe6939f4530724d57b2e39c700cc8d9316cc` |
| `oneg-v2.1.2-original-assets.bin` | `8d90fdab59de15a58c03975f924ff87243701954e59b61faa0e63ccd0f085b80` |

## 3D 模型与外壳设计

教程的 [3D 模型下载栏](docs/index.html#enclosure)提供 ONE-G 主控板 V2.1 和舵机扩展板 V1.0 的 STEP 模型。原始文件位于 `sucai/3D文件/`，下载包保留原始 STEP 文件名和内容。

| 组件下载包 | SHA-256 |
| --- | --- |
| [ONE-G-AI-Board-V2.1-STEP.zip](docs/assets/downloads/models/ONE-G-AI-Board-V2.1-STEP.zip) | `257fc1b38f9f8ad1d164d166d7f463d2579bf98eede36e6d945ffdc4aeefe62e` |
| [ONE-G-Servo-Board-V1.0-STEP.zip](docs/assets/downloads/models/ONE-G-Servo-Board-V1.0-STEP.zip) | `2c25c46e8b55ab86c3812d5ac61d763e973f8cabb58b8ed1cd1bdb3d6ffcc83d` |

新增组件时，将 STEP 原件放到 `sucai/3D文件/`，按组件和硬件版本单独打包。小型 ZIP 放到 `docs/assets/downloads/models/`，适合通过 GitHub Release 分发的大型模型可在卡片里使用 Release 下载地址。在 `docs/index.html` 的 `#enclosure` 下载栏追加卡片，标明组件、版本、格式和下载大小，同时更新上表。核对下载包可解压、STEP 可导入且长度单位和实物一致。

## 内容来源与更新

- ONE-G 板级按键、摄像头、OTA 和舵机说明来自 `oneg-xiaozhi-esp32-2.1` 的源码、`sdkconfig`、板级 README 和 STC 子工程。工具启动命令以 `DIY_TOOL` 各交付包内的 README 为准。
- 标志、主画面表情、猫眼静帧和舵机板图取自 ONE-G 项目。配网、本地 OTA 和玩偶舵机截图由 V2.1 固件的 `main/boards/one-g-s3cam-4g-v2.1/wifi_configuration.html` 构建页面渲染，使用示例数据。小智控制台登录后的页面可能调整。
- 控制板正反面板图和两张 VS Code SDK 配置截图为本次提供的图片，原图保存于 `docs/assets/`。教程中点击图片可查看原尺寸。
- 实物接线、设备码照片和七段操作视频来自 `sucai/`。网页照片和系统连接图在 `docs/assets/hardware/`，MP4 和封面在 `docs/assets/video/`。网页示例遮挡实际设备码，设备码提示视频为无声副本，配网视频省略密码输入。投稿原素材保存在交付目录。替换视频时，同时核对封面、时长和尺寸。
- 修改设备步骤前，优先检查实际交付固件的板型、屏幕、音频、UART1 和唤醒词配置。出厂设备、DIY 全量包及同版本号的新应用 BIN 可能使用不同构建。

[小智官方网站](https://xiaozhi.me/home/zh/) · [小智控制台](https://xiaozhi.me/console/agents) · [官方配网文档](https://docs.xiaozhi.me/zh/getting-started/wifi-and-binding.html)

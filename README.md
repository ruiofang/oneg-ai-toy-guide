# ONE-G AI 玩具使用指南

面向 ONE-G ESP32-S3CAM 4G V2.1 玩具和控制板的中文图文教程。首页按「已装好」「空白板」「已经能对话」提供三个入口，覆盖设备热点配网、小智手机号注册、智能体创建与设备绑定、语音服务、USB 烧录、本地 OTA、玩偶舵机网页配置和表情工具。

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

页面资源使用相对路径。全站由 HTML、CSS、JavaScript 和本地图像组成，直接使用 `docs/` 发布。

[GitHub Pages 发布源说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 交付文件与发布资产

固件、扩展板程序和源码版 DIY 工具见 [ONE-G 配套代码仓库](https://github.com/ruiofang/oneg-xiaozhi-esp32-2.1)。如需在本机取得副本：

```sh
git clone https://github.com/ruiofang/oneg-xiaozhi-esp32-2.1.git
```

教程工程随现有工作区交付，页面「工具与固件」列出准确文件名。烧录和 GIF 工具位于同级 `DIY_TOOL/`，ONE-G 应用 BIN 位于 `oneg-xiaozhi-esp32-2.1/releases/ota/`。页面当前按本地交付包取文件。后续公开提供下载时，可将确认可分发的文件上传到 GitHub Release，并把页面清单里的文件名链接到对应资产。Windows 和 Linux 桌面工具包各超过 100 MB，适合作为 Release 资产分发。

以下校验值对应撰写教程时核对的文件。重新打包后需要更新校验值。

| 文件 | SHA-256 |
| --- | --- |
| `ruio-s3cam-v2.1-usb-batch-v2.1.2.zip` | `9f5d1a3ff052f9ee72252a46b7117a8a364f14249cdcf882b3a39c1505e1be18` |
| `xiaozhi-v2.1.2.bin` | `d08e222204740860152239126e5fce7189c440ff6397f5e93a52e259fd60d211` |
| `ruio-eye-gif-usb.zip` | `cd89067ddf4c717cf1e866c495e17fc8f6677d2399f46d3e8174620e3b2a6c50` |
| `ruio-eye-gif-windows-x64.zip` | `f704936cf674eb8dadba818d361d427a6687ecb9538cb6cc0e7c002a9b76c7f6` |
| `ruio-eye-gif-linux-x86_64.tar.gz` | `dae9a9feb121c0c96088843deeace9c10135b4a043991a727cdedfa75ebafc97` |

## 内容来源与更新

- ONE-G 板级按键、摄像头、OTA 和舵机说明来自 `oneg-xiaozhi-esp32-2.1` 的源码、`sdkconfig`、板级 README 和 STC 子工程。工具启动命令以 `DIY_TOOL` 各交付包内的 README 为准。
- 标志、主画面表情、猫眼静帧和舵机板图取自 ONE-G 项目。配网、本地 OTA 和玩偶舵机截图由 V2.1 固件的 `main/boards/one-g-s3cam-4g-v2.1/wifi_configuration.html` 构建页面渲染，使用示例数据。小智控制台登录后的页面可能调整。
- 控制板正反面板图和两张 VS Code SDK 配置截图为本次提供的图片，原图保存于 `docs/assets/`。教程中点击图片可查看原尺寸。
- 修改设备步骤前，优先检查实际交付固件的板型、屏幕、音频、UART1 和唤醒词配置。出厂设备、DIY 全量包及同版本号的新应用 BIN 可能使用不同构建。

[小智官方网站](https://xiaozhi.me/home/zh/) · [小智控制台](https://xiaozhi.me/console/agents) · [官方配网文档](https://docs.xiaozhi.me/zh/getting-started/wifi-and-binding.html)

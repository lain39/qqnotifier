# QQNotifier - Serverless QQBot API

[![Deploy to Cloudflare Workers](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/lain39/QQNotifier)

**QQNotifier** 是一个基于 Cloudflare Workers 构建的 兼容 Telegram 接口协议的 Serverless QQBot API 转换网关。

它的核心使命是：**打破生态隔离，将[官方 QQ 龙虾机器人](https://q.qq.com/qqbot/openclaw/index.html)接口无缝伪装、转换为的 Telegram Bot API 格式。** 通过这个极度轻量级的转换层，原本只支持 Telegram 推送的优秀开源项目（例如 Uptime Kuma、Grafana、各种探针等工具），也能**零代码修改**、直接利用你的 QQ 机器人进行**消息通知**和**预警**！

---
## 📱预览
<p align="center"><img width="80%" alt="Preview" src="https://github.com/user-attachments/assets/66653643-ac18-438b-b71a-5eb5daad03e1" /></p>

## ✨ 核心亮点

* **🎯 完美伪装 Telegram**: 暴露高度兼容 Telegram `/bot<Token>/sendMessage` 的 API 路由，支持 GET/POST，各大软件无缝对接。
* **⚡ Serverless 零成本运维**: 依托 Cloudflare Workers 全球边缘网络运行，无需购买服务器，无需维护面板，极速响应且完全免费。
* **🧩 模块化重构设计**: 代码结构清晰，路由分发、业务逻辑、QQ API 交互、前端 UI 四层彻底解耦，易于进行二次开发与扩展。
* **✂️ 智能图文拆分与降级机制**: 
  *  QQ 原生接口有 Markdown 内嵌图片的限制，**自动解析 Markdown 图片**并切片分条顺序发送。
  * 遇到富媒体（视频/音频/图片）受阻发送失败时，自动触发**容灾降级**，将媒体 URL 转换为纯文本链接补发，确保预警消息 **100% 触达**。
* **📄 开箱即用的交互式 Web 面板**: 部署后直接访问 Worker 域名，即可获得的 API 文档页面，并内置**纯前端一键获取 OpenID** 的工具。

---

## 🚀 快速部署指南

使用 Wrangler CLI 进行部署，或在 [release](https://github.com/lain39/QQNotifier/releases) 下载最新版。

### 1. 环境准备与代码克隆
请确保你的电脑上安装了 Node.js。
```bash
# 1. 克隆代码或下载压缩包
git clone https://github.com/lain39/QQNotifier.git
cd QQNotifier

# 2. 安装 Wrangler CLI 等依赖
npm install
```

### 2. 配置你的Bot参数
修改项目根目录的 `wrangler.jsonc` 文件，在 `vars` 下配置你的 QQ Bot参数：
```jsonc
// wrangler.jsonc
{
//...
    "vars": {
        "BOT_PROFILES": {
            "你自己设定的Token": {
                "app_id": "机器人ID",
                "secret": "机器人密钥",
                "open_id": "你的OpenID"
            }
        }
    }
}
```
*(注：`app_id` 和 `secret` 在 QQ 开放平台后台获取。`open_id` 如果不知道，请先随便填，部署后通过网页工具获取)*

### 3. 一键部署到云端
```bash
# 运行部署命令，按提示登录你的 Cloudflare 账号
npm run deploy
```

---

## 🔍 在线获取你的 OpenID

QQ Bot的私聊推送依赖于用户的私域 `OpenID`。我们为你提供了最简单的获取方式：

1. 部署成功后，**在浏览器中打开你的 Cloudflare Worker 域名**（例如 `https://qqnotifier.你的用户名.workers.dev`）。
2. 在网页底部的**“在线获取 OpenID”**工具中，输入你的机器人的 `AppID` 和 `Secret`。
3. 点击“开始监听”，然后打开 QQ，**给你的机器人随便发一条私聊消息**。
4. 网页会自动截获并显示你的专属 `OpenID`！
5. 拿到后，将它更新到 `wrangler.jsonc` 中，再次执行 `npm run deploy` 即可完成最终配置。

---

## 📖 API 接入示例

所有软件的通知地址均配置为：
`https://你的Worker域名/bot<你在变量中设置的自定义Token>/sendMessage`

### 案例：接入 Uptime Kuma
进入 Uptime Kuma 的通知设置页面：
* **通知类型 (Notification Type)**: `Telegram`
* **Bot Token**: 填写你配置的 `自定义Token`
* **Custom API URL (自定义 API 接口)**: `https://你的Worker域名`
* **Chat ID**: `1` *(由于 QQ 机制，网关会忽略这里的 ID 并强制发送给预设的 OpenID，所以这里随便填数字即可)*

### 代码直接调用测试 (GET 方式)
```bash
curl "https://你的域名/bot你的Token/sendMessage?text=服务器已离线警告！"
```

### 代码直接调用测试 (POST 方式)
```bash
curl -X POST "https://你的域名/bot你的Token/sendMessage" \
     -H "Content-Type: application/json" \
     -d '{
           "text": "这是一条 **加粗** 的 Markdown 测试",
           "parse_mode": "markdown",
           "image": "https://example.com/alert.png"
         }'
```

---

## 📜 开源协议
本项目采用 [MIT License](LICENSE) 协议开源，你可以自由修改、分发与商用，但请保留原作者信息。
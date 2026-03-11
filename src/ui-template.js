/**
 * 前端页面层：存放 index.html 和获取 OpenID 的 JS 代码
 */
export const INDEX_HTML_TEMPLATE = (baseUrl) => `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" type="image/x-icon" href="https://bot.q.qq.com/wiki/favicon.ico">
    <title>QQNotifier说明文档</title>
    <style>
        :root { --primary: #007aff; --secondary: #5856d6; --bg: #f5f5f7; --card-bg: #ffffff; --text: #1d1d1f; --text-sec: #86868b; --code-bg: #f2f2f7; --border: rgba(0,0,0,0.08); }
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; max-width: 860px; margin: auto; padding: 40px 20px; background: var(--bg); color: var(--text); line-height: 1.6; }
        h1 { font-size: 2.6rem; font-weight: 800; text-align: center; margin-bottom: 40px; background: linear-gradient(135deg, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .card { background: var(--card-bg); padding: 28px; border-radius: 20px; box-shadow: 0 8px 30px rgba(0,0,0,0.04); margin-bottom: 28px; border: 1px solid var(--border); }
        h2 { font-size: 1.4rem; margin-top: 0; display: flex; align-items: center; gap: 10px; border-bottom: 1px solid var(--border); padding-bottom: 12px; margin-bottom: 20px; }
        h3 { font-size: 1.1rem; margin: 20px 0 10px 0; color: var(--primary); }
        code { font-family: "SFMono-Regular", Consolas, monospace; background: var(--code-bg); color: #d63384; padding: 0.2em 0.4em; border-radius: 6px; font-size: 0.9em; word-break: break-all; }
        .code-block { background: #1c1c1e; color: #acacb0; padding: 18px; border-radius: 14px; overflow-x: auto; margin: 12px 0; border: 1px solid #3a3a3c; }
        .code-block code { background: transparent; color: #e5e5ea; padding: 0; }
        .warn-box { background: #fff9e6; border-left: 5px solid #ffcc00; padding: 16px 20px; border-radius: 12px; font-size: 0.95rem; margin: 16px 0; color: #856404; }
        .param-grid { display: grid; grid-template-columns: auto 1fr; gap: 10px 20px; margin: 15px 0; padding: 15px; background: var(--bg); border-radius: 12px; }
        .param-name { font-weight: 700; color: var(--primary); }
        .badge { display: inline-block; padding: 2px 8px; border-radius: 6px; font-size: 0.7rem; font-weight: bold; margin-left: 6px; vertical-align: middle; }
        .badge-new { background: #34c759; color: #fff; }
        .badge-req { background: #ff3b30; color: #fff; }
        .badge-opt { background: #8e8e93; color: #fff; }
        .method { font-weight: 800; color: #fff; padding: 2px 8px; border-radius: 6px; margin-right: 8px; }
        .get { background: #34c759; }
        .post { background: #007aff; }
        ul, ol { padding-left: 20px; }
        li { margin-bottom: 8px; }
        .step-num { display: inline-block; width: 24px; height: 24px; background: var(--primary); color: #fff; border-radius: 50%; text-align: center; line-height: 24px; font-size: 14px; margin-right: 8px; }
        /* GitHub Corner */
        .github-corner:hover .octo-arm { animation: octocat-wave 560ms ease-in-out }
        @keyframes octocat-wave { 0%,100%{transform:rotate(0)} 20%,60%{transform:rotate(-25deg)} 40%,80%{transform:rotate(10deg)} }
        @media (max-width:500px) { .github-corner:hover .octo-arm{animation:none} .github-corner .octo-arm{animation:octocat-wave 560ms ease-in-out} }
    </style>
</head>
<body>
    <!-- GitHub Corner 跳转链接 -->
    <a href="https://github.com/lain39/QQNotifier" target="_blank" class="github-corner" aria-label="View source on GitHub">
        <svg width="80" height="80" viewBox="0 0 250 250" style="fill:#1d1d1f; color:#fff; position: absolute; top: 0; border: 0; right: 0;" aria-hidden="true">
            <path d="M0,0 L115,115 L130,115 L142,142 L250,250 L250,0 Z"></path>
            <path d="M128.3,109.0 C113.8,99.7 119.0,89.6 119.0,89.6 C122.0,82.7 120.5,78.6 120.5,78.6 C119.2,72.0 123.4,76.3 123.4,76.3 C127.3,80.9 125.5,87.3 125.5,87.3 C122.9,97.6 130.6,101.9 134.4,103.2" fill="currentColor" style="transform-origin: 130px 106px;" class="octo-arm"></path>
            <path d="M115.0,115.0 C114.9,115.1 118.7,116.5 119.8,115.4 L133.7,101.6 C136.9,99.2 139.9,98.4 142.2,98.6 C133.8,88.0 127.5,74.4 143.8,58.0 C148.5,53.4 154.0,51.2 159.7,51.0 C160.3,49.4 163.2,43.6 171.4,40.1 C171.4,40.1 176.1,42.5 188.8,56.2 C183.1,58.6 187.2,61.8 190.9,65.4 C194.5,69.0 197.7,73.2 200.1,77.6 C213.8,80.2 216.3,84.9 216.3,84.9 C212.7,93.1 206.9,96.0 205.4,96.6 C205.1,102.4 203.0,107.8 198.3,112.5 C181.9,128.9 168.3,122.5 157.7,114.1 C157.9,116.9 156.7,120.9 152.7,124.9 L141.0,136.5 C139.8,137.7 141.6,141.9 141.8,141.8 Z" fill="currentColor" class="octo-body"></path>
        </svg>
    </a>

    <h1>QQNotifier</h1>
    <p style="text-align: center; color: var(--text-sec); font-size: 1.1rem; margin-top: -30px; margin-bottom: 40px;">
        兼容 Telegram 接口协议的 Serverless QQBot API
    </p>
    
    <div class="card">
        <h2>📍 接口根地址</h2>
        <p>所有 API 调用均基于以下基础路径：</p>
        <div class="code-block">
            <code>${baseUrl}/bot&lt;Token&gt;/sendMessage</code>
        </div>
        <p><small>其中 <code>&lt;Token&gt;</code> 为你在 CF Worker 环境变量 <code>BOT_PROFILES</code> 中定义的键名，见 <a href="#deployment">部署说明</a> 。</small></p>
    </div>

    <div class="card">
        <h2>📖 API 使用指南</h2>
        
        <h3>1. GET 方式同步调用</h3>
        <div class="code-block">
            <small><span class="method get">GET</span></small><code>${baseUrl}/bot&lt;Token&gt;/sendMessage?text=你好&image=URL</code>
        </div>

        <h3>2. POST 方式调用 </h3>
        <div class="code-block">
            <small><span class="method post">POST</span></small><code>Content-Type: application/json</code>
            <pre style="margin: 10px 0 0 0;">
{
  "text": "这是消息内容",
  "parse_mode": "markdown",
  "image": "https://example.com/pic.jpg"
}</pre>
        </div>

        <h3>📝 参数列表</h3>
        <div class="param-grid">
            <div class="param-name">text</div>
            <div>消息主体文本。</div>
            
            <div class="param-name">image</div>
            <div>图片 URL。</div>

            <div class="param-name">video</div>
            <div>视频 URL。</div>

            <div class="param-name">audio</div>
            <div>音频 URL。</div>

            <div class="param-name">parse_mode</div>
            <div>设置为 <code>markdown</code> 启用 QQ Markdown 渲染。</div>

            <div class="param-name">chat_id</div>
            <div><b>随便填</b>。网关会自动使用预设的 <code>open_id</code>。</div>
        </div>
        <p><small>注：<code>text</code> 与媒体参数（<code>image</code>/<code>video</code>/<code>audio</code>）<b>至少要提供一个</b>即可发送。</small></p>
        <p><small>注：经测试，markdown无法发送图片，故服务器会自动拆分发送。放弃了 embed、art 等完全无法正常使用的模式。</small></p>
    </div>

    <div class="card">
        <h2>🛠️ 接入 Uptime Kuma 示例</h2>
        <div class="warn-box">
            <b>关于 chat_id 的重要说明：</b><br>
            在 Uptime Kuma 或其他软件的 Telegram 设置中，<code>chat_id</code> 字段<b>随便填写数字或字符</b>即可（如 <code>123</code>）。网关会自动忽略此值，转而使用你预设好的 <code>open_id</code> 进行私信推送。
        </div>
        <ul>
            <li>通知类型: <b>Telegram</b></li>
            <li>Bot Token: <code>你的网关配置 Token</code></li>
            <li>Custom API URL: <code>${baseUrl}</code></li>
            <li>Chat ID: <code>1 (任意填写)</code></li>
        </ul>
    </div>

    <div class="card">
        <h2>✨ 特性与限制</h2>
        <ul>
            <li><b>图文混排</b>: 网关会扫描 <code>text</code> 中的 Markdown 图片语法 <code>![alt](url)</code>，并自动将其拆分为多条消息发送，保证顺序。</li>
            <li><b>特有扩展</b>: <code>image</code>, <code>video</code>, <code>audio</code> 参数是网关为方便用户直接传 URL 而<b>额外增加的</b>，Telegram 官方 API 原生并不支持在 sendMessage 接口传这些。</li>
            <li><b>兼容性</b>: 仅处理文本、图片和基础 Markdown。Telegram 的其他参数（如按钮、键盘、回复引用等）会被<b>忽略</b>，若包含在 <code>text</code> 中则退化为普通文本显示。</li>
            <li><b>稳定降级</b>: 若 QQ 接口返回富媒体（图片等）发送失败，网关会通过文本消息补发该 URL 链接。</li>
        </ul>
    </div>

    <div class="card" id="deployment">
        <h2>🚀 部署说明 (Cloudflare Workers)</h2>
        <ol>
            <li>新建一个 Cloudflare Worker。</li>
            <li>将本代码复制并粘贴到编辑器中保存。</li>
            <li>在 <b>Settings -> Variables</b> 中添加环境变量：
                <br>名称：<code>BOT_PROFILES</code>
                <br>值（JSON 格式）：
                <pre style="font-size: 12px; background: #f9f9f9; padding: 10px; border: 1px dashed #ccc;">{
  "你自己设定的Token": {
    "app_id": "机器人ID",
    "secret": "机器人密钥",
    "open_id": "你的OpenID"
  }
}</pre>
            </li>
        </ol>
        <div class="warn-box">
            请藏好 <code>你自己设定的Token</code> ，避免他人利用接口给你发送消息。
        </div>
        <p><small>注：<code>app_id</code>和<code>secret</code>于QQ开放平台获取，<code>open_id</code>见 <a href="#openid">在线获取 OpenID</a> 。</small></p>
    </div>

    <div class="card" id="openid">
        <h2>🔍 在线获取 OpenID</h2>
        <p>在这里输入你的机器人凭据，然后在QQ上给机器人发条消息即可捕获你的专属 OpenID。</p>
        
        <div style="display: flex; gap: 10px; margin: 15px 0;">
            <input type="text" id="appId" placeholder="输入 AppID" style="flex: 1; padding: 10px; border-radius: 8px; border: 1px solid var(--border);">
            <input type="password" id="secret" placeholder="输入 Secret" style="flex: 1; padding: 10px; border-radius: 8px; border: 1px solid var(--border);">
            <button onclick="startListen()" style="background: var(--primary); color: white; border: none; padding: 0 20px; border-radius: 8px; cursor: pointer; font-weight: bold;">开始监听</button>
        </div>
        
        <div id="wsLog" class="code-block" style="min-height: 40px; font-family: monospace; text-align: center; color: #a1a1aa;">
            等待操作...
        </div>
    </div>

    <script>
    async function startListen() {
        const appId = document.getElementById('appId').value.trim();
        const secret = document.getElementById('secret').value.trim();
        const logArea = document.getElementById('wsLog');
        
        if (!appId || !secret) {
            alert('请先填写 AppID 和 Secret！');
            return;
        }
        
        logArea.style.color = '#fff';
        logArea.innerText = '⏳ 正在请求 Token...';
        
        try {
            // 请求 Worker 提供的代理接口
            const res = await fetch('/api/getWsInfo', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ appId, secret })
            });
            const data = await res.json();
            
            if (data.error || !data.token) {
                throw new Error(data.error || '获取 Token 失败，请检查凭据');
            }
            
            logArea.innerText = '🔗 Token 获取成功，正在连接 QQ 网关...';
            const ws = new WebSocket(data.url);
            
            ws.onopen = () => {
                logArea.style.color = '#34c759';
                logArea.innerText = '🟢 已连接！请现在打开手机 QQ，给你的机器人发随便发一条消息...';
                // 发送鉴权包
                ws.send(JSON.stringify({
                    op: 2, 
                    d: { token: data.token, intents: 33554432, shard: [0, 1], properties: {} }
                }));
            };
            
            ws.onmessage = (e) => {
                const m = JSON.parse(e.data);
                // 捕获私聊消息事件
                if (m.t === "C2C_MESSAGE_CREATE") {
                    const openId = m.d.author.id;
                    logArea.innerHTML = \`<div style="color:#007aff; font-size:1.2rem; font-weight:bold;">🎉 获取成功！</div>你的 OpenID 是：<br><span style="user-select:all; background:#fff; color:#000; padding:4px 8px; border-radius:6px; margin-top:8px; display:inline-block;">\${openId}</span>\`;
                    ws.close(); // 拿到后就断开连接
                }
            };
            
            ws.onerror = () => { logArea.style.color = '#ff3b30'; logArea.innerText = '❌ WebSocket 连接发生错误'; };
            ws.onclose = () => { 
                if(!logArea.innerHTML.includes('获取成功')) {
                    logArea.style.color = '#ff3b30'; 
                    logArea.innerText += '\\n🔌 连接已断开'; 
                }
            };
            
        } catch(err) {
            logArea.style.color = '#ff3b30';
            logArea.innerText = '❌ 错误: ' + err.message;
        }
    }
    </script>

    <footer style="text-align:center; color: var(--text-sec); font-size: 0.8rem; margin-top: 40px;">
        Powered by Cloudflare Workers & QQ Bot API
    </footer>
</body>
</html>`;
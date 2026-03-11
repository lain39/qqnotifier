/**
 * 项目主入口：负责路由分发和请求接收
 */
import { INDEX_HTML_TEMPLATE } from './ui-template.js';
import { getQQWsInfo } from './qq-api.js';
import { extractParams, handleSendMessage, createJSONResponse, CORS_HEADERS } from './handler.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. 处理预检请求 (CORS)
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: CORS_HEADERS });
    }

    // 2. 首页路由 - 渲染说明文档
    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(INDEX_HTML_TEMPLATE(url.origin), {
        headers: { ...CORS_HEADERS, "Content-Type": "text/html;charset=UTF-8" }
      });
    }

    // 3. 代理接口：前端获取 OpenID 的代理接口
    if (url.pathname === "/api/getWsInfo" && request.method === "POST") {
      try {
        const { appId, secret } = await request.json();
        const data = await getQQWsInfo(appId, secret);
        return createJSONResponse(data);
      } catch (e) {
        return createJSONResponse({ error: e.message }, 500);
      }
    }

    // 4. 路由匹配：/bot<Token>/sendMessage
    const routeMatch = url.pathname.match(/^\/bot([^\/]+)\/sendMessage$/);
    if (!routeMatch) {
      return createJSONResponse({ ok: false, error_code: 404, description: "Not Found" }, 404);
    }

    const token = routeMatch[1];

    // 5. 提取并标准化参数
    const params = await extractParams(request, url);
    
    // text 和 媒体参数 至少要有一个
    if (!params.text && !params.media.image && !params.media.video && !params.media.audio) {
      return createJSONResponse({ ok: false, error_code: 400, description: "Bad Request: Empty content" }, 400);
    }

    // 6. 执行发送逻辑
    return await handleSendMessage(token, params, env);
  }
};
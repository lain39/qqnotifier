/**
 * 业务逻辑层：负责解析参数、切分图文、降级处理
 */
import { sendToQQ } from './qq-api.js';

export const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

/**
 * 统一 JSON 响应生成器
 */
export function createJSONResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status: status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json;charset=UTF-8" }
  });
}

/**
 * 提取请求参数 (支持 GET 和 POST)
 */
export async function extractParams(request, url) {
  let text = "";
  let parseMode = "";
  let media = { image: "", video: "", audio: "" };

  if (request.method === "GET") {
    text = url.searchParams.get("text") || "";
    parseMode = url.searchParams.get("parse_mode") || "";
    media.image = url.searchParams.get("image") || "";
    media.video = url.searchParams.get("video") || "";
    media.audio = url.searchParams.get("audio") || "";
  } else if (request.method === "POST") {
    try {
      const body = await request.json();
      const msg = body.message || body; // 兼容
      text = msg.text || msg.caption || "";
      parseMode = msg.parse_mode || "";
      media.image = msg.image || "";
      media.video = msg.video || "";
      media.audio = msg.audio || "";
    } catch (e) { /* 忽略解析错误 */ }
  }

  return { text, parseMode: parseMode.toLowerCase(), media };
}

/**
 * 处理消息发送的核心逻辑（包含切图逻辑）
 */
export async function handleSendMessage(token, params, env) {
  // 1. 解析环境变量中的配置
  let botProfiles;
  try {
    botProfiles = typeof env.BOT_PROFILES === 'string' ? JSON.parse(env.BOT_PROFILES) : env.BOT_PROFILES;
  } catch (e) {
    return createJSONResponse({ ok: false, description: "Server config error: BOT_PROFILES must be valid JSON." }, 500);
  }

  const profile = botProfiles[token];
  if (!profile || !profile.app_id || !profile.secret || !profile.open_id) {
    return createJSONResponse({ ok: false, error_code: 401, description: "Unauthorized: Invalid Bot Token" }, 401);
  }

  // 2. 消息切片：解析 Markdown 中的图片并与文字分离，保证顺序
  let messageQueue = [];
  if (params.text) {
    const mdImageRegex = /!\[([^\]]*)\]\((https?:\/\/[^\)]+)\)/g;
    let lastIndex = 0;
    let match;

    while ((match = mdImageRegex.exec(params.text)) !== null) {
      if (match.index > lastIndex) {
        const textPart = params.text.substring(lastIndex, match.index).trim();
        if (textPart) messageQueue.push({ type: 'text', content: textPart });
      }
      messageQueue.push({ type: 'image', url: match[2], original: match[0] });
      lastIndex = mdImageRegex.lastIndex;
    }

    if (lastIndex < params.text.length) {
      const textPart = params.text.substring(lastIndex).trim();
      if (textPart) messageQueue.push({ type: 'text', content: textPart });
    }
  }

  // 3. 调用底层服务发送到 QQ
  try {
    const results = await sendToQQ(profile, messageQueue, params.media, params.parseMode);
    return createJSONResponse({
      ok: true,
      result: { message_id: Date.now(), chat: { id: profile.open_id }, _qq_log: results }
    });
  } catch (e) {
    return createJSONResponse({ ok: false, description: e.message }, 500);
  }
}
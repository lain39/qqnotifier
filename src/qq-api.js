/**
 * 底层服务层：专门负责与 QQ 官方接口交互 (获取Token、发消息)
 */

/**
 * 获取 WebSocket 连接所需的 Token 和 URL (用于前端获取 OpenID)
 */
export async function getQQWsInfo(appId, secret) {
  // 1. 拿 Access Token 
  const r = await fetch("https://bots.qq.com/app/getAppAccessToken", {
    method: "POST", 
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ appId, clientSecret: secret })
  });
  
  const tokenData = await r.json();
  if (!tokenData.access_token) {
    throw new Error("密钥错误或请求失败");
  }
  
  // 2. 拿 Gateway URL
  const g = await fetch("https://api.sgroup.qq.com/gateway", {
    headers: { "Authorization": `QQBot ${tokenData.access_token}` }
  });
  const { url: wsUrl } = await g.json();
  
  return { token: `QQBot ${tokenData.access_token}`, url: wsUrl };
}

/**
 * 将队列中的消息和媒体参数发送到 QQ
 */
export async function sendToQQ(profile, queue, mediaParams, parseMode) {
  // 获取实时 Token
  const tokenRes = await fetch("https://bots.qq.com/app/getAppAccessToken", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ appId: profile.app_id, clientSecret: profile.secret })
  });
  const tokenData = await tokenRes.json();
  if (!tokenData.access_token) throw new Error("QQ Auth Failed: " + JSON.stringify(tokenData));
  
  const accessToken = tokenData.access_token;
  const results = [];

  // 发送纯文本/Markdown 的闭包函数
  const postText = async (content) => {
    let payload = { msg_type: 0, content: content };
    if (parseMode === "markdown" || parseMode === "markdownv2") {
      payload = { msg_type: 2, markdown: { content: content } };
    }
    const res = await fetch(`https://api.sgroup.qq.com/v2/users/${profile.open_id}/messages`, {
      method: "POST",
      headers: { "Authorization": `QQBot ${accessToken}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return await res.json();
  };

  // 发送富媒体(图片/视频/音频)并处理失败降级的闭包函数
  const postMedia = async (url, fileType, fallback, label) => {
    try {
      const res = await fetch(`https://api.sgroup.qq.com/v2/users/${profile.open_id}/files`, {
        method: "POST",
        headers: { "Authorization": `QQBot ${accessToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({ file_type: fileType, url: url, srv_send_msg: true })
      });
      const data = await res.json();
      
      // 如果发送失败，触发文本降级补发
      if (!res.ok || data.code || data.err_code) {
        const backRes = await postText(fallback);
        return { type: `${label}_fallback`, data: backRes, err: data };
      }
      return { type: label, data };
    } catch (e) {
      // 网络等异常降级
      const backRes = await postText(fallback);
      return { type: `${label}_error_fallback`, data: backRes, err: e.message };
    }
  };

  // 1. 媒体参数支持独立发送
  if (mediaParams.image) results.push(await postMedia(mediaParams.image, 1, `[图片]: ${mediaParams.image}`, "param_img"));
  if (mediaParams.video) results.push(await postMedia(mediaParams.video, 2, `[视频]: ${mediaParams.video}`, "param_video"));
  if (mediaParams.audio) results.push(await postMedia(mediaParams.audio, 3, `[音频]: ${mediaParams.audio}`, "param_audio"));

  // 2. 处理文本和 Markdown 内部图片
  for (const item of queue) {
    if (item.type === 'text') {
      results.push({ type: 'text', data: await postText(item.content) });
    } else {
      results.push(await postMedia(item.url, 1, item.original, "md_img"));
    }
  }

  return results;
}
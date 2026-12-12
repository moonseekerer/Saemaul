// AI 프록시(Cloudflare Worker) 호출 유틸
// 실제 API 키는 Worker secret에 보관되며, 프론트엔드에는 키가 없다.
// Worker 배포 후 주소를 VITE_AI_PROXY_URL 환경변수로 설정하거나 아래 기본값을 교체할 것.
const AI_PROXY_URL =
  import.meta.env.VITE_AI_PROXY_URL || 'https://saemaul-ai-proxy.anstlr6665.workers.dev';

async function postProxy(path, payload) {
  const response = await fetch(`${AI_PROXY_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.text) {
    throw new Error(data.error || `AI proxy error (HTTP ${response.status})`);
  }
  return data.text;
}

// 커뮤니티 게시글 번역
export function translateText(text, targetLanguage) {
  return postProxy('/translate', { text, targetLanguage });
}

// 챗봇/요약 등 메시지 기반 호출
// language: 'en'이면 Worker가 영어 답변 지시를 시스템 메시지로 덧붙인다 (한국어면 기존대로)
export function chatCompletion(messages, { temperature = 0.2, maxTokens, language } = {}) {
  return postProxy('/chat', { messages, temperature, maxTokens, ...(language ? { language } : {}) });
}

// globalsaemaul.com AI 프록시 (Cloudflare Worker)
// hasa.re.kr 개발키를 secret(HASA_API_KEY)으로 보관하고, 프론트엔드 요청을 중계한다.
// 키는 코드에 넣지 않는다. Cloudflare 대시보드 > Worker > Settings > Variables and Secrets 에서 입력.

const HASA_API_URL = 'https://open.hasa.re.kr/v1/chat/completions';

const ALLOWED_ORIGINS = [
  'https://globalsaemaul.com',
  'https://www.globalsaemaul.com',
  'http://localhost:5173',
];

// 간단한 IP별 속도 제한 (인스턴스 메모리 기준, best-effort)
// hasa 개발키 제한(일 500회, RPM 10)을 보호하기 위해 분당 10회로 제한
const RATE_LIMIT_PER_MINUTE = 10;
const rateMap = new Map();

function corsHeaders(origin) {
  const allowed = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}

function jsonResponse(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) },
  });
}

function checkRateLimit(ip) {
  const now = Date.now();
  const windowStart = now - 60_000;
  const hits = (rateMap.get(ip) || []).filter((t) => t > windowStart);
  if (hits.length >= RATE_LIMIT_PER_MINUTE) return false;
  hits.push(now);
  rateMap.set(ip, hits);
  // 메모리 정리
  if (rateMap.size > 5000) rateMap.clear();
  return true;
}

// messages 배열 검증: 역할/길이 제한
function validateMessages(messages, maxTotalChars) {
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 10) return null;
  let total = 0;
  for (const m of messages) {
    if (!m || !['system', 'user', 'assistant'].includes(m.role)) return null;
    if (typeof m.content !== 'string' || m.content.length === 0) return null;
    total += m.content.length;
    if (total > maxTotalChars) return null;
  }
  return messages.map((m) => ({ role: m.role, content: m.content }));
}

async function callHasa(env, messages, { temperature = 0.2, maxTokens } = {}) {
  const models = [env.HASA_MODEL || 'gpt-4o-mini', env.HASA_FALLBACK_MODEL].filter(Boolean);
  let lastError = 'unknown error';

  for (const model of models) {
    try {
      const res = await fetch(HASA_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${env.HASA_API_KEY}`,
        },
        body: JSON.stringify({
          model,
          messages,
          temperature,
          ...(maxTokens ? { max_tokens: maxTokens } : {}),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        const text = data.choices?.[0]?.message?.content;
        if (text) return { ok: true, text };
        lastError = 'empty response';
      } else {
        lastError = data.error?.message || `HTTP ${res.status}`;
        // 한도 초과(429)는 다른 모델로 바꿔도 소용없으므로 바로 중단
        if (res.status === 429) break;
      }
    } catch (e) {
      lastError = e.message;
    }
  }
  return { ok: false, error: lastError };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (request.method !== 'POST') {
      return jsonResponse({ error: 'method not allowed' }, 405, origin);
    }
    if (!ALLOWED_ORIGINS.includes(origin)) {
      return jsonResponse({ error: 'origin not allowed' }, 403, origin);
    }

    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    if (!checkRateLimit(ip)) {
      return jsonResponse({ error: 'rate limit exceeded, try again in a minute' }, 429, origin);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: 'invalid JSON' }, 400, origin);
    }

    // POST /verify-turnstile { token } — 의견제시 폼 Turnstile 서버 검증
    // secret은 Worker secret TURNSTILE_SECRET_KEY에 보관 (PARK가 대시보드에서 입력)
    if (url.pathname === '/verify-turnstile') {
      if (!env.TURNSTILE_SECRET_KEY) {
        return jsonResponse({ error: 'turnstile not configured' }, 503, origin);
      }
      const token = body && body.token;
      if (typeof token !== 'string' || !token || token.length > 4096) {
        return jsonResponse({ error: 'token required' }, 400, origin);
      }
      try {
        const form = new URLSearchParams();
        form.append('secret', env.TURNSTILE_SECRET_KEY);
        form.append('response', token);
        if (ip !== 'unknown') form.append('remoteip', ip);
        const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
          method: 'POST',
          body: form,
        });
        const data = await r.json().catch(() => ({}));
        return data.success
          ? jsonResponse({ ok: true }, 200, origin)
          : jsonResponse({ ok: false, error: 'verification failed' }, 403, origin);
      } catch {
        return jsonResponse({ error: 'verification unavailable' }, 502, origin);
      }
    }

    if (!env.HASA_API_KEY) {
      return jsonResponse({ error: 'server not configured' }, 500, origin);
    }

    // POST /translate { text, targetLanguage } — 번역 전용, 프롬프트는 서버에서 구성
    if (url.pathname === '/translate') {
      const { text, targetLanguage } = body;
      if (typeof text !== 'string' || !text.trim() || text.length > 5000) {
        return jsonResponse({ error: 'text is required (max 5000 chars)' }, 400, origin);
      }
      const lang = typeof targetLanguage === 'string' && targetLanguage.length <= 30
        ? targetLanguage
        : 'English';
      const messages = [
        {
          role: 'system',
          content: `You are a professional translator for the Saemaul-SDGs Global Platform.
Your task is to accurately translate the user's community post into ${lang}.
Keep the original tone and context. Do NOT output any explanations, prefaces, or notes. ONLY output the direct translation.

[Terminology Guidelines]
1. Traditional 3 Spirits of Saemaul: Always use 'Diligence, Self-help, Cooperation'.
2. Saemaul Spirit 2.0 (Modern): Use 'Sharing, Service, Creativity'. Always translate '창조' as 'Creativity'.
3. '새마을운동': Translate as 'Saemaul Undong'.`,
        },
        { role: 'user', content: text },
      ];
      const result = await callHasa(env, messages, { temperature: 0.2 });
      return result.ok
        ? jsonResponse({ text: result.text }, 200, origin)
        : jsonResponse({ error: result.error }, 502, origin);
    }

    // POST /chat { messages, temperature?, maxTokens?, language? } — 챗봇/요약 공용 중계
    if (url.pathname === '/chat') {
      let messages = validateMessages(body.messages, 30000);
      if (!messages) {
        return jsonResponse({ error: 'invalid messages' }, 400, origin);
      }
      // 영어 화면(language: 'en')에서는 답변도 영어로 강제한다. 한국어/미지정은 기존 그대로.
      if (body.language === 'en') {
        messages = [...messages, {
          role: 'system',
          content: `ANSWER LANGUAGE (highest priority): The user interface is in English, so reply ONLY in English, even if the question or source documents are in Korean. Translate any quoted material into English; do not output Korean sentences, and keep markdown link text in English.
Fixed terminology: '새댕이' = Saedaeng-i, '마을회관' = Village Hall, '새마을운동' = Saemaul Undong, the traditional three spirits = Diligence, Self-help, Cooperation (in this order), Saemaul Spirit 2.0 = Sharing, Service, Creativity.`,
        }];
      }
      const temperature = typeof body.temperature === 'number'
        ? Math.min(Math.max(body.temperature, 0), 1)
        : 0.2;
      const maxTokens = typeof body.maxTokens === 'number'
        ? Math.min(Math.max(Math.floor(body.maxTokens), 1), 2000)
        : undefined;
      const result = await callHasa(env, messages, { temperature, maxTokens });
      return result.ok
        ? jsonResponse({ text: result.text }, 200, origin)
        : jsonResponse({ error: result.error }, 502, origin);
    }

    return jsonResponse({ error: 'not found' }, 404, origin);
  },
};

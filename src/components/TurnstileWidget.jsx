// Cloudflare Turnstile 위젯 (의견제시 폼, 챗봇 첫 진입에서 공용 사용)
// 활성화 방법: 빌드 환경변수 VITE_TURNSTILE_SITE_KEY에 Turnstile site key를 넣으면 켜진다.
// 키가 없으면 위젯은 렌더링되지 않고 기존 방식(수식 캡챠 등)이 그대로 동작한다.
// 서버 검증은 Worker(saemaul-ai-proxy)의 /verify-turnstile에서 secret으로 수행한다.
import React, { useEffect, useRef } from 'react';

export const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';
export const turnstileEnabled = Boolean(TURNSTILE_SITE_KEY);

const AI_PROXY_URL =
  import.meta.env.VITE_AI_PROXY_URL || 'https://saemaul-ai-proxy.anstlr6665.workers.dev';

// 토큰을 Worker에서 검증한다. 성공 시 true.
export async function verifyTurnstileToken(token) {
  if (!turnstileEnabled) return true;
  if (!token) return false;
  try {
    const response = await fetch(`${AI_PROXY_URL}/verify-turnstile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    });
    const data = await response.json().catch(() => ({}));
    return response.ok && data.ok === true;
  } catch {
    return false;
  }
}

let scriptPromise = null;
function loadTurnstileScript() {
  if (window.turnstile) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

// onToken(token|null): 검증 토큰 발급/만료/오류 시 호출
const TurnstileWidget = ({ onToken }) => {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onTokenRef = useRef(onToken);
  onTokenRef.current = onToken;

  useEffect(() => {
    if (!turnstileEnabled) return undefined;
    let cancelled = false;
    loadTurnstileScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return;
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          callback: (token) => onTokenRef.current?.(token),
          'expired-callback': () => onTokenRef.current?.(null),
          'error-callback': () => onTokenRef.current?.(null),
        });
      })
      .catch(() => onTokenRef.current?.(null));
    return () => {
      cancelled = true;
      if (widgetIdRef.current !== null && window.turnstile) {
        try { window.turnstile.remove(widgetIdRef.current); } catch { /* noop */ }
        widgetIdRef.current = null;
      }
    };
  }, []);

  if (!turnstileEnabled) return null;
  return <div ref={containerRef} className="turnstile-widget" />;
};

export default TurnstileWidget;

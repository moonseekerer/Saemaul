import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';

// 메인페이지: 미술관·잡지 편집 스타일.
// 스크롤하면 장면(섹션) 단위로 샥샥 넘어가는 스냅 + 등장 전환을 쓴다.
// 큰 세리프 타이포, 얇은 괘선, 번호 목차, 도판 캡션으로 구성한다.
const Home = ({ onWatchVideo }) => {
  const { t, i18n } = useTranslation();
  const isKo = i18n.language === 'ko';
  const rootRef = useRef(null);
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    // 메인에서만 섹션 스냅을 켠다. 다른 페이지 스크롤에는 영향이 없다.
    document.documentElement.classList.add('home-snap');

    const revealEls = root.querySelectorAll('[data-reveal]');
    const scenes = root.querySelectorAll('[data-scene]');

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return () => document.documentElement.classList.remove('home-snap');
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -6% 0px' },
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sceneObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveScene(Number(entry.target.dataset.scene));
          }
        });
      },
      { threshold: 0.45 },
    );
    scenes.forEach((el) => sceneObserver.observe(el));

    return () => {
      revealObserver.disconnect();
      sceneObserver.disconnect();
      document.documentElement.classList.remove('home-snap');
    };
  }, []);

  const scrollToScene = (idx) => {
    rootRef.current
      ?.querySelector(`[data-scene="${idx}"]`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const index = [
    { no: '01', title: t('features.card3.title'), desc: t('features.card3.desc'), to: '/chatbot' },
    { no: '02', title: t('features.card2.title'), desc: t('features.card2.desc'), to: '/community' },
    { no: '03', title: t('features.card1.title'), desc: t('features.card1.desc'), to: '/saemaul-test' },
    { no: '04', title: t('features.card4.title'), desc: t('features.card4.desc'), to: '/hub' },
  ];

  const partners = [
    { name: t('app.partners.dept'), url: 'https://intdev.yu.ac.kr/intdev/index.do' },
    { name: t('app.partners.psps'), url: 'https://www.yu.ac.kr/pspsk/index.do' },
    { name: t('app.partners.unesco'), url: 'https://unesco.or.kr/%EC%83%88%EB%A7%88%EC%9A%B4%EB%8F%99-%EA%B8%B0%EB%A1%9D%EB%AC%BC/' },
    { name: t('app.partners.foundation'), url: 'https://www.smuf.or.kr/' },
    { name: t('app.partners.center'), url: 'https://www.saemaul.or.kr/home/?mode=main' },
  ];

  const sceneLabels = isKo
    ? ['표지', '목차', '의견과 협력 기관']
    : ['Cover', 'Contents', 'Feedback and partnerships'];

  return (
    <div ref={rootRef} className="bg-[#faf8f3] text-stone-900">
      {/* 장면 표시 점 (넓은 화면에서만) */}
      <div className="fixed right-7 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex" aria-hidden="false">
        {sceneLabels.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => scrollToScene(idx)}
            aria-label={label}
            aria-current={activeScene === idx ? 'true' : undefined}
            className={`rounded-full transition-all duration-500 ${
              activeScene === idx
                ? 'h-8 w-[3px] bg-saemaul-green'
                : 'h-[3px] w-[3px] bg-stone-400 hover:bg-stone-700'
            }`}
          />
        ))}
      </div>

      {/* ── 장면 1. 표지 ─────────────────────────────── */}
      <section data-scene="0" className="home-scene flex min-h-svh flex-col justify-center">
        <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-32 sm:pt-36 lg:pb-10 lg:pt-28">
          <div data-reveal className="flex items-baseline justify-between border-b border-stone-900 pb-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-stone-500">
            <span className="font-display-latin">Saemaul Undong · SDGs</span>
            <span className="font-display-latin hidden sm:inline">Yeungnam University</span>
          </div>

          <div className="grid gap-14 pt-12 lg:grid-cols-12 lg:gap-10 lg:pt-14">
            <div className="lg:col-span-7">
              <p data-reveal className="font-display-latin mb-6 text-[1.65rem] italic leading-none text-saemaul-green sm:text-3xl">
                Towards a Safer and Happier World
              </p>
              <p data-reveal style={{ '--reveal-delay': '80ms' }} className="mb-8 text-sm font-medium tracking-wide text-stone-500">
                {t('hero.badge')}
              </p>
              <h1 data-reveal style={{ '--reveal-delay': '160ms' }} className="font-serif-display text-[2.7rem] font-semibold leading-[1.12] tracking-[-0.02em] break-keep sm:text-6xl lg:text-[4.7rem]">
                {t('hero.title1')}
                <br />
                <span className="text-saemaul-green">{t('hero.title2')}</span>
              </h1>
              <p data-reveal style={{ '--reveal-delay': '260ms' }} className="mt-10 max-w-xl text-base leading-[1.95] text-stone-600 break-keep sm:text-lg">
                {t('hero.subtitle')}
              </p>
              <div data-reveal style={{ '--reveal-delay': '360ms' }} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link
                  to="/hub"
                  className="inline-flex items-center gap-2 bg-stone-900 px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-saemaul-green"
                >
                  {t('hero.cta_start')}
                  <ArrowRight size={16} />
                </Link>
                <button
                  onClick={onWatchVideo}
                  className="inline-flex items-center gap-2 border-b border-stone-900 pb-1 text-sm font-semibold tracking-wide transition-colors hover:border-saemaul-green hover:text-saemaul-green"
                >
                  <Play size={14} className="fill-current" />
                  {t('hero.cta_demo')}
                </button>
              </div>
            </div>

            <figure data-reveal="image" style={{ '--reveal-delay': '220ms' }} className="lg:col-span-5 lg:pt-3">
              <div className="border border-stone-300 bg-white p-3">
                <img
                  src="/assets/national-sm-map.png"
                  alt={isKo ? '한국에서 세계로 이어지는 새마을운동 협력 지도' : 'Map of Saemaul cooperation spreading from Korea to the world'}
                  className="aspect-[4/3] w-full object-cover grayscale-[35%] sepia-[18%]"
                />
              </div>
              <figcaption className="mt-3 flex justify-between text-xs tracking-wide text-stone-500">
                <span>{isKo ? '도판 1. 새마을운동의 세계 확산' : 'Plate 1. The global spread of Saemaul Undong'}</span>
                <span className="font-display-latin">1970 —</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── 장면 2. 목차 ─────────────────────────────── */}
      <section data-scene="1" className="home-scene flex min-h-svh flex-col justify-center border-t border-stone-300">
        <div className="mx-auto w-full max-w-6xl px-6 py-24 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p data-reveal className="font-display-latin text-[11px] font-semibold uppercase tracking-[0.35em] text-stone-500">Contents</p>
              <h2 data-reveal style={{ '--reveal-delay': '90ms' }} className="font-serif-display mt-5 text-3xl font-semibold leading-snug tracking-[-0.01em] break-keep sm:text-[2.6rem] sm:leading-[1.25]">
                {t('features.title')}
              </h2>
              <p data-reveal style={{ '--reveal-delay': '180ms' }} className="mt-6 max-w-sm text-sm leading-[1.95] text-stone-600 break-keep">
                {t('features.subtitle')}
              </p>
            </div>

            <ol className="lg:col-span-8">
              {index.map((item, idx) => (
                <li
                  key={item.no}
                  data-reveal
                  style={{ '--reveal-delay': `${idx * 110}ms` }}
                  className="border-t border-stone-300 last:border-b"
                >
                  <Link to={item.to} className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 py-7 transition-[padding] duration-500 hover:pl-3 sm:grid-cols-[4.5rem_1fr_auto] sm:gap-6">
                    <span className="font-display-latin text-xl italic text-stone-400 transition-colors group-hover:text-saemaul-green">
                      {item.no}
                    </span>
                    <span>
                      <span className="font-serif-display block text-2xl font-semibold tracking-[-0.01em] break-keep transition-colors group-hover:text-saemaul-green sm:text-[1.75rem]">
                        {item.title}
                      </span>
                      <span className="mt-2 block max-w-xl text-sm leading-[1.85] text-stone-600 break-keep">
                        {item.desc}
                      </span>
                    </span>
                    <span className="hidden items-center gap-1 text-xs font-semibold uppercase tracking-widest text-stone-500 transition-colors group-hover:text-saemaul-green sm:inline-flex">
                      {t('features.learn_more')}
                      <ArrowUpRight size={14} />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── 장면 3. 의견 + 협력 기관 (판권면) ────────────────── */}
      <section data-scene="2" className="home-scene flex min-h-svh flex-col justify-center border-t border-stone-300">
        <div className="mx-auto w-full max-w-6xl px-6 py-24 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p data-reveal className="font-display-latin text-[11px] font-semibold uppercase tracking-[0.35em] text-stone-500">Feedback</p>
              <h2 data-reveal style={{ '--reveal-delay': '90ms' }} className="font-serif-display mt-5 text-3xl font-semibold leading-snug tracking-[-0.01em] break-keep sm:text-[2.6rem] sm:leading-[1.25]">
                {t('app.feedbackBanner.title')}
              </h2>
              <p data-reveal style={{ '--reveal-delay': '180ms' }} className="mt-5 max-w-xl text-sm leading-[1.95] text-stone-600 break-keep">
                {t('app.feedbackBanner.desc')}
              </p>
            </div>
            <div data-reveal style={{ '--reveal-delay': '240ms' }} className="lg:col-span-4 lg:text-right">
              <Link
                to="/feedback"
                className="inline-flex items-center gap-2 border border-stone-900 px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors hover:bg-stone-900 hover:text-white"
              >
                {t('app.feedbackBanner.cta')}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div data-reveal style={{ '--reveal-delay': '160ms' }} className="mt-24 border-t border-stone-300 pt-12">
            <p className="font-display-latin text-[11px] font-semibold uppercase tracking-[0.35em] text-stone-500">
              Partnerships &amp; Cooperation
            </p>
            <ul className="mt-7 flex flex-wrap gap-x-10 gap-y-3">
              {partners.map((partner) => (
                <li key={partner.url}>
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif-display text-lg text-stone-600 transition-colors hover:text-saemaul-green"
                  >
                    {partner.name}
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-display-latin mt-14 text-xl italic text-stone-400">
              Towards a Safer and Happier World
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
